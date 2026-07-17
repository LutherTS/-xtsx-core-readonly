import { successFalse, successTrue } from "@lutherts/error-handling";

import { getSourceCodeFromPath } from "get-sourcecode";

import { commentedDirectives_blockedImports } from "../../library/constants/rationales/index.js";

import { blockedImportMessageId } from "../constants/ids/messages/index.js";
import { blockedImportDataId } from "../constants/ids/data/index.js";

import { getTsExtensionFromFilename } from "../utilities/index.js";
import { getCommentedDirectiveIntelReadonly } from "../utilities/get-cd-intel-readonly.js";

/**
 * @typedef {import("../../types/index.ts").ImportDeclaration} ImportDeclaration
 * @typedef {import("../../types/index.ts").ImportExpression} ImportExpression
 * @typedef {import("../../types/index.ts").ResolverFactory} ResolverFactory
 * @typedef {import("../../types/index.ts").CommentedDirective} CommentedDirective
 * @typedef {import("../../types/index.ts").ImportRulesReport} ImportRulesReport
 * @typedef {import("../../types/index.ts").SourceLocation} SourceLocation
 */

/* importFlows */

// importSubFlow

export const importSubFlow = (
  /** @type {string} */ importPath,
  /** @type {ResolverFactory} */ resolver,
  /** @type {string} */ filename,
  /** @type {CommentedDirective} */ importingFileCommentedDirective,
  /** @type {ImportRulesReport} */ report,
  /** @type {SourceLocation} */ loc,
) => {
  // Resolves the import path.
  const absoluteImportFilename =
    resolver.resolveFileSync(filename, importPath).path ?? null;
  console.debug("absoluteImportFilename is:", absoluteImportFilename);

  // Does not operate on paths it could not resolve.
  if (!absoluteImportFilename) return successFalse;

  // Does not operate on paths that aren't TypeScript paths.
  const getTsExtensionFromFilenameResults = getTsExtensionFromFilename(
    absoluteImportFilename,
  );
  if (!getTsExtensionFromFilenameResults.success) return successFalse;

  const { tsExtension } = getTsExtensionFromFilenameResults;

  console.debug("Resolved import path obtained.");

  // Now gets the source code of the imported path. (Specific to readonly. In DFA, will simply read `directives.json` instead.)
  const getSourceCodeFromPathResults = getSourceCodeFromPath(
    absoluteImportFilename,
  );
  if (!getSourceCodeFromPathResults.success) return successFalse;

  const { sourceCode } = getSourceCodeFromPathResults;

  // Gets the validated commented directive of the imported file.
  const getCommentedDirectiveIntelReadonlyResults =
    getCommentedDirectiveIntelReadonly(sourceCode, tsExtension, report, loc);
  if (!getCommentedDirectiveIntelReadonlyResults.success) return successFalse;

  const { commentedDirective: importedFileCommentedDirective } =
    getCommentedDirectiveIntelReadonlyResults;

  console.debug("Imported file commented directive validated.");

  const blockedImportRationale = /** @type {string | undefined} */ (
    commentedDirectives_blockedImports[importingFileCommentedDirective][
      importedFileCommentedDirective
    ]
  );

  if (blockedImportRationale) {
    const data = {
      [blockedImportDataId]: blockedImportRationale,
    };

    report({ loc, messageId: blockedImportMessageId, data });
    return successFalse;
  }

  return /** @type {const} */ ({
    importedFileCommentedDirective,
    ...successTrue,
  });
};

// importDeclarationFlow

export const importDeclarationFlow = (
  /** @type {ImportDeclaration} */ node,
  /** @type {ResolverFactory} */ resolver,
  /** @type {string} */ filename,
  /** @type {CommentedDirective} */ importingFileCommentedDirective,
  /** @type {ImportRulesReport} */ report,
) => {
  // Does not operate on `import type`.
  if (node.importKind === "type") return;

  // Gets the import path as a specifier.
  const importPath = node.source.value;

  importSubFlow(
    importPath,
    resolver,
    filename,
    importingFileCommentedDirective,
    report,
    node.loc,
  );
};

// importExpressionFlow

export const importExpressionFlow = (
  /** @type {ImportExpression} */ node,
  /** @type {ResolverFactory} */ resolver,
  /** @type {string} */ filename,
  /** @type {CommentedDirective} */ importingFileCommentedDirective,
  /** @type {ImportRulesReport} */ report,
) => {
  // Gets the import path as a specifier.
  const nodeSource = node.source;
  if (nodeSource.type !== "Literal") return;

  const nodeSourceValue = nodeSource.value;
  if (typeof nodeSourceValue !== "string") return;

  const importPath = nodeSourceValue;

  importSubFlow(
    importPath,
    resolver,
    filename,
    importingFileCommentedDirective,
    report,
    node.loc,
  );
};
