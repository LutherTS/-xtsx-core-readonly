import { composedVariablesExclusives } from "../../comment-variables/index.js";

import { commentedDirectives_commentedModules } from "../constants/commented-directives.js";

/**
 * @typedef {import("../../types/index.js").CommentedDirective} CommentedDirective
 */

/* makeSpecificViolationMessage */

const makeIntroForSpecificViolationMessage =
  /** @template {CommentedDirective} T, @template {CommentedDirective} U */ (
    /** @type {T} */ importingFileCommentedDirective,
    /** @type {U} */ importedFileCommentedDirective,
  ) => {
    const importingFileCommentedModule =
      commentedDirectives_commentedModules[importingFileCommentedDirective];
    const importedFileCommentedModule =
      commentedDirectives_commentedModules[importedFileCommentedDirective];

    return /** @type {const} */ (
      `${importingFileCommentedModule}s are not allowed to import ${importedFileCommentedModule}s.`
    );
  };

/** @public */
export const makeSpecificViolationMessage =
  /** @template {CommentedDirective} T, @template {CommentedDirective} U, @template {string} V */ (
    /** @type {T} */ importingFileCommentedDirective,
    /** @type {U} */ importedFileCommentedDirective,
    /** @type {V} */ cannotMessage,
  ) =>
    /** @type {const} */ (
      `${composedVariablesExclusives._inThisContext.value}, ${makeIntroForSpecificViolationMessage(importingFileCommentedDirective, importedFileCommentedDirective)} ${cannotMessage}`
    );
