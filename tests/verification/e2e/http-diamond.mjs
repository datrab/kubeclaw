import fs from 'node:fs';

const blueprint = JSON.parse(fs.readFileSync(new URL('./fixtures/ops-diamond/blueprint.json', import.meta.url), 'utf8'));
export const httpTasks = Object.freeze(Object.fromEntries(blueprint.modules.map(({id, task}) => [id, task])));

export function httpSurface(id, base) {
  const module = blueprint.modules.find(entry => entry.id === id);
  if (!module || !base) throw new Error('HTTP_DIAMOND_UNKNOWN_MODULE');
  const extra = module.ownedPaths.filter(file => !base.source_paths.includes(file));
  const inherited = blueprint.modules.filter(entry => module.dependsOn.includes(entry.id))
    .flatMap(entry => entry.provides ?? []);
  return {
    ...base,
    role: module.role,
    source_paths: [...module.ownedPaths],
    provided_surfaces: [...(base.provided_surfaces ?? []), ...extra],
    consumed_surfaces: [...(base.consumed_surfaces ?? []), ...inherited],
    summary: module.task,
  };
}

export const browserProof = `
test('deployed frontend presents successive backend request IDs', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('head link[rel="alternate"][href="/status.html"]')).toHaveCount(1);
  const observe = async (trigger: () => Promise<unknown>) => {
    const [response] = await Promise.all([
      page.waitForResponse(r => r.url() === new URL('/api/status', page.url()).href && r.request().method() === 'GET'),
      trigger(),
    ]);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/^application\\/json(?:;|$)/i);
    const body = await response.json();
    expect(body).toEqual({ requestId: expect.stringMatching(/^[0-9a-f]{32}$/) });
    await expect(page.locator('output#request-id')).toBeVisible();
    await expect(page.locator('output#request-id')).toHaveText(body.requestId);
    return body.requestId;
  };
  const initial = await observe(() => page.goto('/status.html'));
  const next = await observe(() => page.locator('button#refresh').click());
  expect(next).not.toEqual(initial);
});
`;
