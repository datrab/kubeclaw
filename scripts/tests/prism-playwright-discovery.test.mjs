import test from 'node:test';
import assert from 'node:assert/strict';
import mobile from '../../spikes/prism/mobile-editor/playwright.config.mjs';
import isolated from '../../spikes/prism/preview-isolation/playwright.config.mjs';

// Package-managed discovery keeps the executable aligned with the lockfile and
// honors PLAYWRIGHT_BROWSERS_PATH rather than assuming a host browser revision.
for (const [name, config] of Object.entries({mobile, isolated})) {
  test(`${name} uses the installed Playwright browser, not a stale absolute path`, () => {
    assert.equal(config.use?.launchOptions?.executablePath, undefined);
    assert.equal(config.use?.channel, undefined);
    assert.equal(config.use?.headless, true);
  });
}
