import {
  typeScriptAndJSXCompatible as languageOptions,
  noInlineConfig as linterOptions,
} from "@lutherts/get-sourcecode";

import { tsExtensions } from "../../library/constants/index.js";

import {
  dfaReadonlyPlugin,
  dfaReadonlyPluginName,
} from "../plugins/dfa-readonly.js";

import { importRulesRuleName } from "../rules/import-rules.js";

/**
 * @typedef {import("../../types/index.ts").Config} Config
 */

/* dfaReadonlyConfig */

const tsExtensionsGlobs = tsExtensions.map(
  (e) => /** @type {const} */ (`**/*${e}`),
); // might end up needing to be exported from the entry file in the future
const xTsExtensionsGlobs = tsExtensions.map(
  (e) => /** @type {const} */ (`**/*.x${e}`),
); // ...and perhaps to do so as a readonly

/**
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY
 *
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE:
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY/$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES
 *
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE:
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA
 *
 * @public
 */
export const dfaReadonlyConfig = /** @satisfies {Config} */ ({
  files: tsExtensionsGlobs,
  ignores: xTsExtensionsGlobs,
  plugins: {
    [dfaReadonlyPluginName]: dfaReadonlyPlugin,
  },
  rules: {
    [/** @type {const} */ (`${dfaReadonlyPluginName}/${importRulesRuleName}`)]:
      "warn",
  },
  languageOptions,
  linterOptions,
});
