import { importRulesName } from "../constants/names/rules/index.js";

import {
  getTsExtensionFromFilename,
  // getCommentedDirectiveFromSourceCode,
  // getReactDirectiveFromSourceCode,
  // validateCommentedDirectiveWithTsExtension,
  // validateCommentedDirectiveWithReactDirective,
} from "../utilities/index.js";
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
    if (!sourceCode) return; // Always makes sure that the visited file has actually valid JavaScript syntax.

    console.debug("filename is:", filename);

    // First, ensures to work only on TypeScript files.
    // Technically this can be configured in the ESLint config itself, but the rule (and its utilities) need to be independently verified.
    const getTsExtensionFromFilenameResults =
      getTsExtensionFromFilename(filename);
    if (!getTsExtensionFromFilenameResults.success) return {};

    const { tsExtension } = getTsExtensionFromFilenameResults;
    console.debug("tsExtension is:", tsExtension);

    const getCommentedDirectiveIntelReadonlyResults =
      getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
    if (!getCommentedDirectiveIntelReadonlyResults.success) return {};

    const { commentedDirective, reactDirective } =
      getCommentedDirectiveIntelReadonlyResults;
    console.debug("commentedDirective is:", commentedDirective);
    console.debug("reactDirective is:", reactDirective);

    // getCommentedDirectiveIntelReadonly
    // (In DFA, returns the messageIds that need to be triggered on errors.)

    // // Second, gets the commented directive from the `sourceCode`.
    // const commentedDirective = getCommentedDirectiveFromSourceCode(sourceCode);
    // console.debug("commentedDirective is:", commentedDirective);
    // // Does nothing if the file doesn't have a commented directive.
    // if (!commentedDirective) return {};

    // // Third, gets the React directive or lack thereof too.
    // const reactDirective = getReactDirectiveFromSourceCode(sourceCode);
    // console.debug("reactDirective is:", reactDirective);

    // // Validates the commented directive to its TS extension.
    // const validateCommentedDirectiveWithTsExtensionResults =
    //   validateCommentedDirectiveWithTsExtension(
    //     commentedDirective,
    //     tsExtension,
    //   );
    // if (!validateCommentedDirectiveWithTsExtensionResults.success) return {};

    // // Validates the commented directive to its React directive.
    // const validateCommentedDirectiveWithReactDirectiveResults =
    //   validateCommentedDirectiveWithReactDirective(
    //     commentedDirective,
    //     reactDirective,
    //   );
    // if (!validateCommentedDirectiveWithReactDirectiveResults.success) return {};

    console.debug("Commented directive validated.");

    return {};
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
