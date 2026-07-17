import { getSourceCodeFromPath } from "get-sourcecode";

import { commentedDirectives_blockedImports } from "../../library/constants/rationales/index.js";

import { getTsExtensionFromFilename } from "../utilities/index.js";
import { getCommentedDirectiveIntelReadonly } from "../utilities/get-cd-intel-readonly.js";

/**
 * @typedef {import("../../types/index.ts").ImportDeclaration} ImportDeclaration
 * @typedef {import("../../types/index.ts").ImportExpression} ImportExpression
 * @typedef {import("../../types/index.ts").ResolverFactory} ResolverFactory
 * @typedef {import("../../types/index.ts").CommentedDirective} CommentedDirective
 * @typedef {import("../../types/index.ts").ImportRulesReport} ImportRulesReport
 */

/* importFlows */

const importSubFlow = (
  /** @type {ImportDeclaration | ImportExpression} */ node,
  /** @type {ResolverFactory} */ resolver,
  /** @type {string} */ filename,
  /** @type {CommentedDirective} */ importingFileCommentedDirective,
  /** @type {ImportRulesReport} */ report,
  /** @type {string} */ importPath,
) => {
  // Resolves the import path.
  const absoluteImportFilename =
    resolver.resolveFileSync(filename, importPath).path ?? null;
  console.debug("absoluteImportFilename is:", absoluteImportFilename);

  // Does not operate on paths it could not resolve.
  if (!absoluteImportFilename) return;

  // Does not operate on paths that aren't TypeScript paths.
  const getTsExtensionFromFilenameResults = getTsExtensionFromFilename(
    absoluteImportFilename,
  );
  if (!getTsExtensionFromFilenameResults.success) return;

  const { tsExtension } = getTsExtensionFromFilenameResults;

  console.debug("Resolved import path obtained.");

  // Now gets the source code of the imported path. (Specific to readonly. In DFA, will simply read `directives.json` instead.)
  const getSourceCodeFromPathResults = getSourceCodeFromPath(
    absoluteImportFilename,
  );
  if (!getSourceCodeFromPathResults.success) return;

  const { sourceCode } = getSourceCodeFromPathResults;

  // Gets the validated commented directive of the imported file.
  const getCommentedDirectiveIntelReadonlyResults =
    getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
  if (!getCommentedDirectiveIntelReadonlyResults.success) return;

  const { commentedDirective: importedFileCommentedDirective } =
    getCommentedDirectiveIntelReadonlyResults;

  console.debug("Imported file commented directive validated.");

  const blockedImportRationale = /** @type {string | undefined} */ (
    commentedDirectives_blockedImports[importingFileCommentedDirective][
      importedFileCommentedDirective
    ]
  );

  // That's where the blocked import gets reported.
  if (blockedImportRationale) {
    console.debug("Import blocked.");
    return;
  }

  console.debug("Import allowed.");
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
    node,
    resolver,
    filename,
    importingFileCommentedDirective,
    report,
    importPath,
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
    node,
    resolver,
    filename,
    importingFileCommentedDirective,
    report,
    importPath,
  );
};
