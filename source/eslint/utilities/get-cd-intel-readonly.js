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

// export const validateCommentedDirective = (
//   /** @type {CommentedDirective} */ commentedDirective,
//   /** @type {TsExtension} */ tsExtension,
//   /** @type {ImportRulesReport} */ report,
//   /** @type {SourceLocation} */ loc,
// ) => {
//   // Validates the commented directive to its TypeScript extension.
//   const validateCommentedDirectiveWithTsExtensionResults =
//     validateCommentedDirectiveWithTsExtension(commentedDirective, tsExtension);
//   if (!validateCommentedDirectiveWithTsExtensionResults.success) {
//     const data = {
//       [tsExtensionFailedDataId]:
//         commentedDirectives_tsExtensionsMessages[commentedDirective],
//     };

//     report({ loc, messageId: tsExtensionFailedMessageId, data });
//     return validateCommentedDirectiveWithTsExtensionResults;
//   }

//   // Gets the React directive or lack thereof too.
//   const reactDirective = getReactDirectiveFromSourceCode(sourceCode);

//   // Validates the commented directive to its React directive.
//   const validateCommentedDirectiveWithReactDirectiveResults =
//     validateCommentedDirectiveWithReactDirective(
//       commentedDirective,
//       reactDirective,
//     );
//   if (!validateCommentedDirectiveWithReactDirectiveResults.success) {
//     const data = {
//       [reactDirectiveFailedDataId]:
//         commentedDirectives_reactDirectivesMessages[commentedDirective],
//     };

//     report({ loc, messageId: reactDirectiveFailedMessageId, data });
//     return validateCommentedDirectiveWithReactDirectiveResults;
//   }

//   return /** @type {const} */ ({
//     commentedDirective,
//     reactDirective,
//     ...successTrue,
//   });
// };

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
    tsExtension,
    report,
    loc,
  );

  // // Validates the commented directive to its TypeScript extension.
  // const validateCommentedDirectiveWithTsExtensionResults =
  //   validateCommentedDirectiveWithTsExtension(commentedDirective, tsExtension);
  // if (!validateCommentedDirectiveWithTsExtensionResults.success) {
  //   const data = {
  //     [tsExtensionFailedDataId]:
  //       commentedDirectives_tsExtensionsMessages[commentedDirective],
  //   };

  //   report({ loc, messageId: tsExtensionFailedMessageId, data });
  //   return validateCommentedDirectiveWithTsExtensionResults;
  // }

  // // Gets the React directive or lack thereof too.
  // const reactDirective = getReactDirectiveFromSourceCode(sourceCode);

  // // Validates the commented directive to its React directive.
  // const validateCommentedDirectiveWithReactDirectiveResults =
  //   validateCommentedDirectiveWithReactDirective(
  //     commentedDirective,
  //     reactDirective,
  //   );
  // if (!validateCommentedDirectiveWithReactDirectiveResults.success) {
  //   const data = {
  //     [reactDirectiveFailedDataId]:
  //       commentedDirectives_reactDirectivesMessages[commentedDirective],
  //   };

  //   report({ loc, messageId: reactDirectiveFailedMessageId, data });
  //   return validateCommentedDirectiveWithReactDirectiveResults;
  // }

  // return /** @type {const} */ ({
  //   commentedDirective,
  //   reactDirective,
  //   ...successTrue,
  // });
};
