import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

/**
 * ESLint 9 flat config with the Next.js presets:
 *
 * - next/core-web-vitals: Next.js, React, React Hooks and accessibility rules
 * - next/typescript: typescript-eslint recommended rules
 * - prettier: reports formatting issues and turns off the rules that conflict with Prettier
 */
const eslintConfig = [{ ignores: ['.next/**', 'out/**', 'next-env.d.ts'] }, ...compat.extends('next/core-web-vitals', 'next/typescript', 'plugin:prettier/recommended')];

export default eslintConfig;
