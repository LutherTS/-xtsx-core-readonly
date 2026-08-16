// import {
//   USE_AGNOSTIC_CONDITIONS,
//   USE_AGNOSTIC_STRATEGIES,
// } from "../../library/constants/commented-directives.js";

// import { dissimilarExportMessageId } from "../constants/ids/messages/index.js";
// import { dissimilarExportDataId } from "../constants/ids/data/index.js";
// import { commentedDirectives_dissimilarExportsMessages } from "../constants/commented-directives.js";

import { importSubFlow } from "./imports.js";

import { handleDissimilarExport } from "../utilities/index.js";

/**
 * @typedef {import("../../types/index.ts").ExportNamedDeclaration} ExportNamedDeclaration
 * @typedef {import("../../types/index.ts").ExportAllDeclaration} ExportAllDeclaration
 * @typedef {import("../../types/index.ts").ResolverFactory} ResolverFactory
 * @typedef {import("../../types/index.ts").CommentedDirective} CommentedDirective
 * @typedef {import("../../types/index.ts").ImportRulesReport} ImportRulesReport
 */

/* exportFlows */

// exportNamedDeclarationFlow

export const exportNamedDeclarationFlow = (
  /** @type {ExportNamedDeclaration | ExportAllDeclaration} */ node,
  /** @type {ResolverFactory} */ resolver,
  /** @type {string} */ filename,
  /** @type {CommentedDirective} */ importingFileCommentedDirective,
  /** @type {ImportRulesReport} */ report,
) => {
  // Does not operate on `export type`.
  if (node.exportKind === "type") return;

  // Does not operate on internal exports, only on re-exports.
  const nodeSource = node.source;
  if (!nodeSource) return;

  // Gets the import path as a specifier.
  const importPath = nodeSource.value;

  const importSubFlowResults = importSubFlow(
    importPath,
    resolver,
    filename,
    importingFileCommentedDirective,
    report,
    node.loc,
  );
  if (!importSubFlowResults.success) return;

  const { importedFileCommentedDirective } = importSubFlowResults;

  handleDissimilarExport(
    importingFileCommentedDirective,
    importedFileCommentedDirective,
    report,
    node.loc,
  );

  // // Does nothing further here if the importing file's commented directive is "use agnostic strategies" or "use agnostic conditions", since they already can't import their own modules (and are the only ones who cannot do so).
  // if (
  //   importingFileCommentedDirective === USE_AGNOSTIC_CONDITIONS ||
  //   importingFileCommentedDirective === USE_AGNOSTIC_STRATEGIES
  // )
  //   return;

  // // Reports on dissimilar commented directives.
  // const dissimilarExportRationale = /** @type {string | undefined} */ (
  //   commentedDirectives_dissimilarExportsMessages[
  //     importingFileCommentedDirective
  //   ][importedFileCommentedDirective]
  // );

  // if (dissimilarExportRationale) {
  //   // if (importingFileCommentedDirective !== importedFileCommentedDirective) {
  //   const data = {
  //     [dissimilarExportDataId]: dissimilarExportRationale,
  //   };

  //   report({ loc: node.loc, messageId: dissimilarExportMessageId, data });
  //   return;
  // }
};

// exportAllDeclarationFlow

export const exportAllDeclarationFlow = exportNamedDeclarationFlow; // until the time where they'll behave differently, which is expected not to be the case in readonly
