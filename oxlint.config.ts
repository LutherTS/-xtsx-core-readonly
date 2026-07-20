import { defineConfig } from "oxlint";

export default defineConfig({
  categories: {
    correctness: "warn",
  },
  ignorePatterns: ["tsdown/library/index.mjs"],
  overrides: [
    {
      jsPlugins: ["eslint-plugin-tsdoc"],
      files: ["core-readonly.d.ts", "core-readonly.public.d.ts"],
      rules: {
        "tsdoc/syntax": "error",
        "typescript/no-useless-empty-export": "off",
      },
    },
    {
      files: ["source/tests/suites/**/*"],
      rules: {
        "unicorn/no-empty-file": "off",
        "eslint/no-unused-vars": "off",
      },
    },
  ],
});
