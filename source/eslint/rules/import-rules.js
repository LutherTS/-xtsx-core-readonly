import { importRulesName } from "../constants/names/rules/index.js";

import {
  getTsExtensionFromFilename,
  getCommentedDirectiveFromSourceCode,
  getReactDirectiveFromSourceCode,
} from "../utilities/index.js";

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
    if (!sourceCode) return; // Always makes sure that the visited file has actually valid JavaScript syntax.

    console.debug("filename is:", filename);

    // First, ensures to work only on TypeScript files.
    // Technically this can be configured in the ESLint config itself, but the rule (and its utilities) need to be independently verified.
    const getTsExtensionFromFilenameResults =
      getTsExtensionFromFilename(filename);
    if (!getTsExtensionFromFilenameResults.success) return {};

    const { extension } = getTsExtensionFromFilenameResults;
    console.debug("extension is:", extension);

    // Second, gets the commented directive from the `sourceCode`. Which needs to include the addition of the React directives there.
    const commentedDirective = getCommentedDirectiveFromSourceCode(sourceCode);
    console.debug("commentedDirective is:", commentedDirective);
    const reactDirective = getReactDirectiveFromSourceCode(sourceCode);
    console.debug("reactDirective is:", reactDirective);

    return {};
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
