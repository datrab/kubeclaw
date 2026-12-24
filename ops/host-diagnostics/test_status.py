import json
from pathlib import Path
import subprocess
import tempfile
import threading
import time
import unittest
from unittest.mock import patch
import collect
import serve

class Status(unittest.TestCase):
    def test_encryption(self):
        for text, expected in [('Enabled',True), ('Disabled, no configuration file found',False), ('other',None)]:
            raw = 'Encryption Status: '+text+'\nCurrent Rotation Stage: reencrypt_finished\nServer Encryption Hashes: All hashes match\nActive Key: OMIT'
            with patch('collect.command',return_value=raw) as cmd:
                self.assertEqual(collect.encryption(),{'enabled':expected,'rotation':'reencrypt_finished','hashesMatch':True})
                cmd.assert_called_once_with('/usr/local/bin/k3s','secrets-encrypt','status')
        self.assertEqual(set(collect.CHECKS),serve.TOOLS)

    def test_failure(self):
        with tempfile.TemporaryDirectory() as folder, patch.dict(collect.CHECKS,{'mock':lambda: (_ for _ in ()).throw(OSError('sensitive'))},clear=True):
            collect.collect(Path(folder))
            record=json.loads((Path(folder)/'mock.json').read_text())
            self.assertEqual(set(record),{'status','sampledAt'})
            self.assertEqual(record['status'],'unavailable')

    def test_mtls(self):
        with tempfile.TemporaryDirectory() as folder:
            root=Path(folder)
            def openssl(*args):
                subprocess.run(['openssl',*args],check=True,cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            openssl('req','-x509','-newkey','ec','-pkeyopt','ec_paramgen_curve:P-256','-nodes','-days','1','-subj','/CN=offline-test','-out','ca.crt','-keyout','ca.key','-addext','basicConstraints=critical,CA:TRUE')
            for name,san,eku in [('server','IP:127.0.0.1','serverAuth'),('client','URI:urn:kubeclaw:ops-mcp:host-reader','clientAuth'),('other','URI:urn:wrong','clientAuth')]:
                dest=root/name
                dest.mkdir()
                (dest/'ca.crt').write_bytes((root/'ca.crt').read_bytes())
                (root/'ext').write_text('subjectAltName='+san+'\nextendedKeyUsage='+eku+'\nbasicConstraints=critical,CA:FALSE\n')
                openssl('req','-new','-newkey','ec','-pkeyopt','ec_paramgen_curve:P-256','-nodes','-subj','/CN='+name,'-out','leaf.csr','-keyout',name+'/tls.key')
                openssl('x509','-req','-in','leaf.csr','-CA','ca.crt','-CAkey','ca.key','-CAcreateserial','-days','1','-extfile','ext','-out',name+'/tls.crt')
            with serve.make_server('127.0.0.1',root/'server',root,0) as srv:
                task=threading.Thread(target=srv.serve_forever,daemon=True)
                task.start()
                try:
                    f=root/'get_secrets_encryption_status.json'
                    for age,ok in [(0,True),(240,False)]:
                        f.write_text(json.dumps({'status':'ok','sampledAt':int(time.time())-age,'data':{'enabled':True,'rotation':'start','hashesMatch':True}}))
                        subprocess.run(['node','--input-type=module','-e',"""
import assert from 'node:assert/strict';
import {readHost} from './src/host-status.mjs';
const request=id=>readHost('get_secrets_encryption_status','127.0.0.1',undefined,process.argv[1]+'/'+id,+process.argv[2]);
if(process.argv[3]==='True') assert.equal((await request('client')).data.enabled,true);
else await assert.rejects(request('client'),/UNAVAILABLE/);
await assert.rejects(request('other'),/UNAVAILABLE/);
""",str(root),str(srv.server_port),str(ok)],cwd=Path(__file__).resolve().parents[2]/'tools/ops-mcp',check=True,timeout=15)
                finally:
                    srv.shutdown()
                    task.join()
if __name__=='__main__':
    unittest.main()
