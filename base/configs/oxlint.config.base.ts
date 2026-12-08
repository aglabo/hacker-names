// src: base/configs/oxlint.config.base.ts
// @(#) : shared oxlint settings with type-aware linting
//
// Copyright (c) 2025- atsushifx <https://github.com/atsushifx>
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

// system config
import { defineConfig } from 'oxlint';

// config
export default defineConfig({
  // rule categories: correctness is fatal, suspicious is advisory
  categories: {
    correctness: 'error',
    suspicious: 'warn',
  },
  // type-aware rules need type information; typeCheck also reports TypeScript errors
  options: {
    typeAware: true,
    typeCheck: true,
  },
  // oxlint 1.97 enables this rule, but oxlint-tsgolint 7.0.2009 does not implement it yet
  // ("unknown rule" error). Remove once a tsgolint release supports it.
  rules: {
    'typescript/no-unsafe-class-instance-assignment': 'off',
  },
  // build output, dependencies, caches and scratch files
  ignorePatterns: ['dist', 'node_modules', '.cache', 'temp'],
});
