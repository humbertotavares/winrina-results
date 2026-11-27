import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: ["dist/**", "node_modules/**", "src/generated/**"],
  },

  {
    files: ["src/**/*.ts"],

    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
    ],

    languageOptions: {
      globals: globals.node,
    },

    rules: {
      complexity: ["error", 10],

      "max-lines-per-function": [
        "warn",
        {
          max: 30,
          skipBlankLines: true,
          skipComments: true,
        },
      ],

      "max-params": ["error", 4],

      "@typescript-eslint/no-explicit-any": "error",
    },
  },
]);