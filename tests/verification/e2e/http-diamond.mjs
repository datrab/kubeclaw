// Selected only when generating a fresh four-module acceptance fixture.
export const httpTasks = Object.freeze({
  '01-nginx': 'Inside the existing server block in nginx/default.conf add the directive: include /etc/nginx/api/*.inc; Preserve all headers, routes and the existing listener.',
  '02-nginx': 'Implement the backend in nginx/status.inc. Define location = /api/status with default_type application/json and return 200 JSON with exactly one key requestId set to the Nginx $request_id variable (32 lowercase hex digits). Preserve inherited headers. No static ID or request input.',
  '03-nginx': 'Implement the frontend in src/status.html and src/assets/status.js. Load the external same-origin script from /assets/status.js. On page load and each click of button#refresh fetch /api/status with cache no-store, validate the successful JSON requestId as 32 lowercase hex digits and write it into output#request-id via textContent. Display a clear error for invalid responses. No inline script.',
  '04-nginx': 'Package nginx/status.inc as /etc/nginx/api/status.inc using Dockerfile COPY. Add <link rel="alternate" href="/status.html"> to the head of src/index.html. Preserve the literal REAL_E2E_RUN_ID_PLACEHOLDER and both branch links. Do not embed run identity in the HTML.',
});

export function httpSurface(id, base) {
  const extra = {
    '02-nginx': ['nginx/status.inc'],
    '03-nginx': ['src/status.html', 'src/assets/status.js'],
  }[id] ?? [];
  if (!httpTasks[id]) throw new Error('HTTP_DIAMOND_UNKNOWN_MODULE');
  return {
    ...base,
    role: id === '02-nginx' ? 'backend' : id === '03-nginx' ? 'frontend' : base.role,
    source_paths: [...base.source_paths, ...extra],
    provided_surfaces: [...(base.provided_surfaces ?? []), ...extra],
    consumed_surfaces: [...(base.consumed_surfaces ?? []),
      ...(id === '04-nginx' ? ['nginx/status.inc', 'src/status.html', 'src/assets/status.js'] : [])],
    summary: httpTasks[id],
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
