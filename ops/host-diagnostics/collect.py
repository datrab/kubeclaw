"""One local timer invocation. Never invoked by an HTTP request."""
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time

STATE = Path('/run/kubeclaw-host-status')
UNITS = ('k3s.service', 'tailscaled.service', 'ssh.service', 'systemd-timesyncd.service')
STAGES = {'start', 'prepare', 'rotate', 'reencrypt_request', 'reencrypt_active', 'reencrypt_finished'}

def command(*args):
    return subprocess.run(args, check=True, timeout=8, text=True, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL,
                          env={'LC_ALL':'C', 'PATH':'/usr/local/bin:/usr/bin:/bin'}).stdout

def encryption():
    raw = command('/usr/local/bin/k3s', 'secrets-encrypt', 'status')
    fields = {}
    for line in raw.splitlines():
        key, _, value = line.partition(':')
        if key.strip() in fields:
            raise ValueError('ambiguous status')
        fields[key.strip()] = value.strip()
    state = fields.get('Encryption Status')
    stage = fields.get('Current Rotation Stage')
    hashes = fields.get('Server Encryption Hashes')
    return {'enabled': {'Enabled':True, 'Disabled':False, 'Disabled, no configuration file found':False}.get(state),
            'rotation':stage if stage in STAGES else 'unknown',
            'hashesMatch':{'All hashes match':True, 'Hashes do not match':False}.get(hashes)}

def resources():
    mem = {k:int(v)*1024 for k,v in re.findall(r'^(MemTotal|MemAvailable|SwapTotal|SwapFree):\s+(\d+) kB',Path('/proc/meminfo').read_text(),re.M)}
    return {'logicalCPUs':os.cpu_count(), **mem}

def storage():
    result = {}
    for label, path in [('root','/'),('k3s','/var/lib/rancher/k3s'),('localPath','/var/lib/rancher/k3s/storage')]:
        if Path(path).is_dir():
            fs = os.statvfs(path)
            result[label] = {'totalBytes':fs.f_blocks*fs.f_frsize,'availableBytes':fs.f_bavail*fs.f_frsize,
                             'freeInodes':fs.f_favail, 'sameDeviceAsRoot':os.stat(path).st_dev==os.stat('/').st_dev}
    return result

def services():
    result = {}
    for unit in UNITS:
        value = command('/usr/bin/systemctl','show','--property=ActiveState','--value',unit).strip()
        result[unit] = value if value in {'active','inactive','failed','activating','deactivating','reloading'} else 'unknown'
    return result

def updates():
    # Local APT metadata only. No refresh, download, install or package names.
    info = command('/usr/bin/apt','list','--upgradable')
    return {'upgradable':sum(1 for line in info.splitlines() if '[upgradable from:' in line),
            'rebootRequired':Path('/run/reboot-required').exists(), 'source':'local-apt-cache'}

def health():
    return {'uptimeSeconds':int(float(Path('/proc/uptime').read_text().split()[0])),
            'load':list(os.getloadavg()),'failedUnits':len(command('/usr/bin/systemctl','list-units',
            '--state=failed','--no-legend','--plain','--no-pager').splitlines())}

CHECKS = {'get_secrets_encryption_status':encryption, 'get_host_resources':resources,
          'get_host_storage':storage, 'get_host_services':services, 'get_host_updates':updates,
          'get_host_health':health}

def collect(directory):
    for name, probe in CHECKS.items():
        try:
            item = {'status':'ok','data':probe()}
        except (OSError, ValueError, subprocess.SubprocessError, IndexError):
            item = {'status':'unavailable'}
        item['sampledAt'] = int(time.time())
        with tempfile.NamedTemporaryFile(mode='w',dir=directory,delete=False) as f:
            json.dump(item,f,allow_nan=False)
            os.fchmod(f.fileno(),0o640)
        os.replace(f.name,directory/(name+'.json'))

if __name__ == '__main__':
    collect(STATE)
