import { assessVendor } from './vendor-image-policy.mjs';
import { blocksRelease } from './security-report.mjs';
import { readReleaseScan } from './upstream-security-policy.mjs';

const args = process.argv.slice(2);
const local = args[0] === '--local';
const [role, reference, localImageId, directory, code] = local ? args.slice(1) : [undefined, args[0], undefined, args[1], args[2]];
if (local && !['nova','prism-agent','buster-gateway','buster-runtime','namespace-controller','archviewer','prism-control','prism-studio','prism-worker','prism-ingestion','kubeclaw-ops-mcp','kubeclaw-codex-ops'].includes(role)) throw new Error('Unknown local runtime role');
const image = await assessVendor(readReleaseScan({ reference, ...(local ? { role, localImageId } : {}), sources: [], categories: [] }, directory, Number(code)));
const upstream = image.findings.filter(finding => finding.deferredReason).length;
const deferred = image.findings.filter(finding => !finding.fixed && !finding.deferredReason).length;
console.log(`Security gate: ${image.status}; ${image.findings.length - deferred - upstream} blocking, ${deferred} without published fix (advisory only), ${upstream} upstream advisories (non-blocking).`);
// Keep actionable package/version detail visible without requiring artifact access.
const blocking = image.findings.filter(finding => finding.fixed && !finding.deferredReason);
for (const finding of blocking.slice(0, 20)) {
  console.log('Blocking finding: ' + JSON.stringify({id:finding.id, package:finding.package,
    installed:finding.installed, fixed:finding.fixed, severity:finding.severity}));
}
if (blocking.length > 20) console.log(`${blocking.length - 20} additional blocking findings in the saved JSON report.`);
if (image.vendor) console.log('Vendor verification', JSON.stringify(image.vendor));
for (const f of image.findings.filter(f => f.riskReview)) console.warn('Risk review required', f.id, f.riskReview);
if (image.error) console.error(image.error);
// Preserve infrastructure failure separately from completed vulnerability scans.
process.exitCode = image.status === 'error' ? 2 : blocksRelease(image) ? 1 : 0;
