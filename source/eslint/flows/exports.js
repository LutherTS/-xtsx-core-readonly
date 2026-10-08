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
};

// exportAllDeclarationFlow

export const exportAllDeclarationFlow = exportNamedDeclarationFlow; // until the time where they'll behave differently, which is expected not to be the case in readonly
