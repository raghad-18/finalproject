import js from "@eslint/js";
import globals from "globals";
import cypressPlugin from "eslint-plugin-cypress/flat";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Base recommended JS rules
  js.configs.recommended,

  // Cypress specific configuration
  cypressPlugin.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "no-var": "error",
      "no-unused-vars": "error",
      semi: ["error", "always"],
      "no-extra-semi": "error",
      eqeqeq: "error",
      "no-multi-spaces": "error",
    },
  },
]);
