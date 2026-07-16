import { importRulesName } from "../constants/names/rules/index.js";

import { getTsExtensionFromFilename } from "../utilities/index.js";
import { getCommentedDirectiveIntelReadonly } from "../utilities/get-cd-intel-readonly.js";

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
    if (!sourceCode) return; // Always makes sure that the visited file has actually valid parsable JavaScript syntax.
    console.debug("filename is:", filename);

    // Ensures to work only on TypeScript files.
    // Technically this can be configured in the ESLint config itself, but the rule need to verify it independently.
    const getTsExtensionFromFilenameResults =
      getTsExtensionFromFilename(filename);
    if (!getTsExtensionFromFilenameResults.success) return {};

    const { tsExtension } = getTsExtensionFromFilenameResults;
    console.debug("tsExtension is:", tsExtension);

    // Gets the validated commented directive.
    const getCommentedDirectiveIntelReadonlyResults =
      getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
    if (!getCommentedDirectiveIntelReadonlyResults.success) return {};

    const { commentedDirective, reactDirective } =
      getCommentedDirectiveIntelReadonlyResults;
    console.debug("commentedDirective is:", commentedDirective);
    console.debug("reactDirective is:", reactDirective);

    console.debug("Commented directive validated.");

    return {};
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
