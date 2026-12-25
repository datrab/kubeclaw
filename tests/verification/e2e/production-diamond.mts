// The production fixture uses sorted IDs for the foundation and final integration.
// Reject a different graph instead of silently removing its ordering constraints.
export function validateDiamond(modules: Record<string, { depends_on?: unknown; owned_paths?: unknown }>): void {
  const ids = Object.keys(modules).sort();
  if (ids.length !== 4 || ids.some(id => !/^[a-z0-9][a-z0-9-]*$/u.test(id))) throw new Error('DIAMOND_IDS_INVALID');
  const [base, left, right, join] = ids as [string, string, string, string];
  const dependencies = (id: string, required: string[], optional: string[] = []) => {
    const deps = modules[id]!.depends_on;
    if (!Array.isArray(deps) || new Set(deps).size !== deps.length
      || required.some(dep => !deps.includes(dep))
      || deps.some(dep => !required.includes(dep) && !optional.includes(dep))) throw new Error('DIAMOND_DEPENDENCIES_INVALID');
  };
  dependencies(base, []);
  dependencies(left, [base]);
  dependencies(right, [base]);
  dependencies(join, [left, right], [base]);
  const paths = (id: string): string[] => {
    const owned = modules[id]!.owned_paths;
    if (!Array.isArray(owned) || !owned.length || owned.some(file => typeof file !== 'string'
      || file.includes('\\') || file.split('/').some((part: string) => !part || part === '.' || part === '..'))) {
      throw new Error('DIAMOND_OWNERSHIP_INVALID');
    }
    return owned;
  };
  const first = paths(left), second = paths(right);
  if (first.some(a => second.some(b => a === b || a.startsWith(b + '/') || b.startsWith(a + '/')))) {
    throw new Error('DIAMOND_OWNERSHIP_OVERLAP');
  }
}
