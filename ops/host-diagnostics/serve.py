"""Unprivileged TLS responder for six fixed paths. No subprocesses or URL parameters."""
import ipaddress
import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
import ssl
import sys
import time

TOOLS = {'get_secrets_encryption_status','get_host_resources','get_host_storage',
         'get_host_services','get_host_updates','get_host_health'}
CLIENT = ('URI','urn:kubeclaw:ops-mcp:host-reader')

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def do_GET(self):
        if CLIENT not in self.connection.getpeercert().get('subjectAltName',()):
            return self.send_error(403)
        name = self.path.removeprefix('/v1/')
        if name not in TOOLS or self.path != '/v1/'+name:
            return self.send_error(404)
        try:
            with (self.server.state/(name+'.json')).open('rb') as f:
                body = f.read(8193)
            if len(body)>8192 or not 0 <= time.time()-json.loads(body)['sampledAt'] < 180:
                raise ValueError()
        except (OSError,ValueError,TypeError,KeyError):
            return self.send_error(503)
        self.send_response(200)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

class Server(HTTPServer):
    def get_request(self):
        sock,addr = super().get_request()
        sock.settimeout(3)
        try:
            return self.context.wrap_socket(sock,server_side=True),addr
        except OSError:
            sock.close()
            raise

def make_server(address,certs,state,port=9444):
    ip=ipaddress.IPv4Address(address)
    if not any(ip in ipaddress.ip_network(net) for net in ('10.0.0.0/8','172.16.0.0/12','192.168.0.0/16','100.64.0.0/10','127.0.0.0/8')):
        raise ValueError('Expected a private IPv4 address')
    tls=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    tls.minimum_version=ssl.TLSVersion.TLSv1_3
    tls.verify_mode=ssl.CERT_REQUIRED
    tls.load_verify_locations(cafile=certs/'ca.crt')
    tls.load_cert_chain(certs/'tls.crt',certs/'tls.key')
    server=Server((str(ip),port),Handler)
    server.context=tls
    server.state=state
    return server

if __name__ == '__main__':
    make_server(sys.argv[1],Path('/etc/kubeclaw-host-status'),Path('/run/kubeclaw-host-status')).serve_forever()
