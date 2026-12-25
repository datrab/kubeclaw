import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export function checkLocation(source, target) {
  const forbidden = ['GIT_DIR','GIT_WORK_TREE','GIT_COMMON_DIR','GIT_INDEX_FILE','GIT_OBJECT_DIRECTORY','GIT_ALTERNATE_OBJECT_DIRECTORIES','GIT_NAMESPACE'];
  const root = fs.realpathSync(source);
  if (forbidden.some(key => process.env[key] !== undefined) ||
      target === root || target.startsWith(root + path.sep) || root.startsWith(target + path.sep)) {
    throw new Error('OPS_PROJECT_NOT_ISOLATED');
  }
}

export function checkRepository(source, target) {
  checkLocation(source, target);
  const git = (...args) => execFileSync('git', args, {cwd:target, encoding:'utf8'}).trim();
  const dot = path.join(target, '.git');
  if (fs.realpathSync(target) !== target || !fs.lstatSync(dot).isDirectory() ||
      git('rev-parse','--show-toplevel') !== target ||
      git('rev-parse','--path-format=absolute','--git-common-dir') !== dot ||
      git('remote') !== '') throw new Error('OPS_PROJECT_NOT_ISOLATED');
}
