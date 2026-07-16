import { successFalse, successTrue } from "@lutherts/error-handling";

import {
  getCommentedDirectiveFromSourceCode,
  getReactDirectiveFromSourceCode,
  validateCommentedDirectiveWithTsExtension,
  validateCommentedDirectiveWithReactDirective,
} from "./index.js";

/**
 * @typedef {import("../../types/index.ts").SourceCode} SourceCode
 * @typedef {import("../../types/index.ts").TsExtension} TsExtension
 */

/* getCommentedDirectiveIntelReadonly */
// (In DFA, `getCommentedDirectiveIntel` returns the messageIds that need to be triggered on errors.)

export const getCommentedDirectiveIntelReadonly = (
  /** @type {SourceCode} */ sourceCode,
  /** @type {TsExtension} */ tsExtension,
) => {
  // Gets the commented directive from the `sourceCode`.
  const commentedDirective = getCommentedDirectiveFromSourceCode(sourceCode);
  // Does nothing if the file doesn't have a commented directive.
  if (!commentedDirective) return /** @type {const} */ ({ ...successFalse });

  // Validates the commented directive to its TypeScript extension.
  const validateCommentedDirectiveWithTsExtensionResults =
    validateCommentedDirectiveWithTsExtension(commentedDirective, tsExtension);
  if (!validateCommentedDirectiveWithTsExtensionResults.success)
    return validateCommentedDirectiveWithTsExtensionResults;

  // Gets the React directive or lack thereof too.
  const reactDirective = getReactDirectiveFromSourceCode(sourceCode);

  // Validates the commented directive to its React directive.
  const validateCommentedDirectiveWithReactDirectiveResults =
    validateCommentedDirectiveWithReactDirective(
      commentedDirective,
      reactDirective,
    );
  if (!validateCommentedDirectiveWithReactDirectiveResults.success)
    return validateCommentedDirectiveWithReactDirectiveResults;

  return /** @type {const} */ ({
    commentedDirective,
    reactDirective,
    ...successTrue,
  });
};
