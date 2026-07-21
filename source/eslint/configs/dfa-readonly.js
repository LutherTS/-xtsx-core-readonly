import {
  typeScriptAndJSXCompatible as languageOptions,
  noInlineConfig as linterOptions,
} from "@lutherts/get-sourcecode";

import {
  dfaReadonlyPlugin,
  dfaReadonlyPluginName,
} from "../plugins/dfa-readonly.js";

import { importRulesRuleName } from "../rules/import-rules.js";

/**
 * @typedef {import("../../types/index.js").Config} Config
 */

/* dfaReadonlyConfig */

/** @public */
export const dfaReadonlyConfig = /** @satisfies {Config} */ ({
  plugins: {
    [dfaReadonlyPluginName]: dfaReadonlyPlugin,
  },
  rules: {
    [`${dfaReadonlyPluginName}/${importRulesRuleName}`]: "warn",
  },
  languageOptions,
  linterOptions,
});
