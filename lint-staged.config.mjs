/**
 * @param {string[]} filenames
 */
const apiTsFiles = (filenames) => {
  const relative = filenames.map((file) => file.replace(/^apps\/api\//, ''));
  if (relative.length === 0) {
    return [];
  }
  return [
    `pnpm --filter api exec eslint --max-warnings=0 --fix ${relative.join(' ')}`,
  ];
};

export default {
  'apps/api/**/*.ts': apiTsFiles,
  '*.{json,md,yml,yaml}': 'prettier --write',
};
