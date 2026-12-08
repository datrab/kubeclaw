import fs from 'node:fs';
import path from 'node:path';

/** Read-only diagnostic of the mounted delegation under the worker identity.
 * Host ancestors are intentionally not exposed to the worker. Their limits,
 * races and actual launch success remain authoritative kernel/runtime checks;
 * this is not full Playwright execution readiness. Never delegates or repairs.
 */
export function browserCgroupDiagnostic(root: string | undefined): { controlsAvailable: boolean; code: string } {
  try {
    if (!root) return { controlsAvailable: false, code: 'BROWSER_PLAYWRIGHT_CGROUP_UNAVAILABLE' };
    const canonical = fs.realpathSync(root);
    if (canonical === '/' || canonical === '/sys/fs/cgroup') {
      return { controlsAvailable: false, code: 'BROWSER_PLAYWRIGHT_CGROUP_UNSAFE' };
    }
    if (fs.statfsSync(canonical).type !== 0x63677270) {
      return { controlsAvailable: false, code: 'BROWSER_PLAYWRIGHT_CGROUP_UNAVAILABLE' };
    }
    const read = (file: string, maximumBytes = 4096) => {
      const descriptor = fs.openSync(path.join(canonical, file), 'r');
      try {
        const bytes = Buffer.alloc(maximumBytes);
        const size = fs.readSync(descriptor, bytes, 0, bytes.length, null);
        return bytes.subarray(0, size).toString('utf8').trim();
      } finally { fs.closeSync(descriptor); }
    };
    const controllers = read('cgroup.controllers').split(/\s+/u);
    const enabled = read('cgroup.subtree_control').split(/\s+/u);
    if (!['cpu', 'memory', 'pids'].every(controller => controllers.includes(controller) && enabled.includes(controller))
      || read('cgroup.procs', 1)) return { controlsAvailable: false, code: 'BROWSER_PLAYWRIGHT_CGROUP_NOT_DELEGATED' };
    const depth = read('cgroup.max.depth');
    const descendants = read('cgroup.max.descendants');
    const count = /^nr_descendants\s+(\d+)$/mu.exec(read('cgroup.stat'))?.[1];
    const limit = (value: string) => value === 'max' ? Infinity : /^\d+$/u.test(value) ? Number(value) : NaN;
    if (!(limit(depth) > 0) || count === undefined || !(limit(descendants) > Number(count))) {
      return { controlsAvailable: false, code: 'BROWSER_PLAYWRIGHT_CGROUP_CAPACITY_UNAVAILABLE' };
    }
    for (const file of ['', 'cgroup.procs', 'cgroup.subtree_control']) {
      fs.accessSync(path.join(canonical, file), fs.constants.W_OK);
    }
    return { controlsAvailable: true, code: 'BROWSER_PLAYWRIGHT_CGROUP_CONTROLS_AVAILABLE' };
  } catch {
    // Do not expose host paths or native filesystem diagnostics on health routes.
    return { controlsAvailable: false, code: 'BROWSER_PLAYWRIGHT_CGROUP_UNAVAILABLE' };
  }
}
