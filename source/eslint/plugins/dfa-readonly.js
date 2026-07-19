import { dfaReadonlyName } from "../constants/names/plugins/index.js";

import importRulesRule, { importRulesRuleName } from "../rules/import-rules.js";

/**
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY
 *
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE:
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES
 *
 * @public
 */
export const dfaReadonlyPlugin = Object.freeze({
  rules: {
    [importRulesRuleName]: importRulesRule,
  },
});

export default dfaReadonlyPlugin;

/** @public */
export const dfaReadonlyPluginName = dfaReadonlyName;
