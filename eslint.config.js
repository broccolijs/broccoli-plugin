import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import mochaPlugin from 'eslint-plugin-mocha';

export default [
  { ignores: ['node_modules', 'dist', 'tmp', 'test/fixtures', 'test/tmp', 'test/multidep'] },
  prettierRecommended,
  {
    rules: {
      strict: 'error',
      'no-var': 'error',
      'no-console': 'off',
      'no-process-exit': 'off',
      'object-shorthand': 'error',
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tsParser, sourceType: 'module' },
    plugins: { '@typescript-eslint': tsPlugin },
    rules: {
      ...tsPlugin.configs['flat/recommended'].reduce(
        (all, config) => ({ ...all, ...config.rules }),
        {}
      ),
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-member-accessibility': 'off',
    },
  },
  {
    files: ['test/**/*.js'],
    ...mochaPlugin.configs.recommended,
    rules: {
      'mocha/no-exclusive-tests': 'error',
      'mocha/handle-done-callback': 'error',
    },
  },
];
