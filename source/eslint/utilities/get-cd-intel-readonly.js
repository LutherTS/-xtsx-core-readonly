import { successFalse } from "@lutherts/error-handling";

import {
  getCommentedDirectiveFromSourceCode,
  validateCommentedDirective,
} from "./index.js";

/**
 * @typedef {import("../../types/index.ts").SourceCode} SourceCode
 * @typedef {import("../../types/index.ts").TsExtension} TsExtension
 * @typedef {import("../../types/index.ts").ImportRulesReport} ImportRulesReport
 * @typedef {import("../../types/index.ts").SourceLocation} SourceLocation
 */

/* getCommentedDirectiveIntelReadonly */

export const getCommentedDirectiveIntelReadonly = (
  /** @type {SourceCode} */ sourceCode,
  /** @type {TsExtension} */ tsExtension,
  /** @type {ImportRulesReport} */ report,
  /** @type {SourceLocation} */ loc,
) => {
  // Gets the commented directive from the `sourceCode`.
  const commentedDirective = getCommentedDirectiveFromSourceCode(sourceCode);
  // Does nothing if the file doesn't have a commented directive.
  if (!commentedDirective) return successFalse;

  return validateCommentedDirective(
    commentedDirective,
    sourceCode,
    tsExtension,
    report,
    loc,
  );
};
