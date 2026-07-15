import { importRulesName } from "../constants/names/rules/index.js";

/**
 * @typedef {import("../../types/index.js").ImportRulesRule} ImportRulesRule
 */

/* importRulesRule */

const rule = /** @type {ImportRulesRule} */ ({
  meta: {
    type: "problem",
  },
  create: (context) => {
    const { sourceCode, filename } = context;
    if (!sourceCode) return; // Always make sure that the visited file has actually valid JavaScript syntax.

    console.debug("filename is:", filename);

    return {};
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
