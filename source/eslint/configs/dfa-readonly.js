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
});
