// import { getSourceCodeFromPath } from "get-sourcecode";

// import { getTsconfig } from "get-tsconfig";

// import { commentedDirectives_blockedImports } from "../../library/constants/rationales/index.js";

import { importRulesName } from "../constants/names/rules/index.js";

// import {
//   getTsExtensionFromFilename,
//   makeResolver,
// } from "../utilities/index.js";
// import { getCommentedDirectiveIntelReadonly } from "../utilities/get-cd-intel-readonly.js";

import { importingFileFlow } from "../flows/importing-file.js";
import {
  importDeclarationFlow,
  importExpressionFlow,
} from "../flows/imports.js";

/**
 * @typedef {import("../../types/index.js").ImportRulesRule} ImportRulesRule
 */

/* importRulesRule */

const rule = /** @type {ImportRulesRule} */ ({
  meta: {
    type: "problem",
  },
  create: (context) => {
    const { sourceCode, filename, report } = context;
    if (!sourceCode) return; // Always makes sure that the visited file has actually valid parsable JavaScript syntax.

    const importingFileFlowResults = importingFileFlow(filename, sourceCode);
    if (!importingFileFlowResults.success) return {};

    const { importingFileCommentedDirective, resolver } =
      importingFileFlowResults;

    // // Ensures to work only on TypeScript files.
    // // Technically this can be configured in the ESLint config itself, but the rule need to verify it independently.
    // const getTsExtensionFromFilenameResults =
    //   getTsExtensionFromFilename(filename);
    // if (!getTsExtensionFromFilenameResults.success) return {};

    // const { tsExtension } = getTsExtensionFromFilenameResults;

    // // Also makes sure there's an actual governing tsconfig.json, all while retrieving `tsconfigResults`.
    // const tsconfigResults = getTsconfig(filename);
    // if (!tsconfigResults) return {};

    // // Gets the validated importing file's commented directive.
    // // (None of this will be needed in DFA. DFA will simply look up the normalized version of `filename` on `directives.json` to find the validated commented directive.)
    // const getCommentedDirectiveIntelReadonlyResults =
    //   getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
    // if (!getCommentedDirectiveIntelReadonlyResults.success) return {};

    // const { commentedDirective: importingFileCommentedDirective } =
    //   getCommentedDirectiveIntelReadonlyResults;
    // console.debug(
    //   "importingFileCommentedDirective is:",
    //   importingFileCommentedDirective,
    // );

    // console.debug("Importing file commented directive validated.");

    // // Makes the resolver to resolve import paths.
    // const resolver = makeResolver(tsconfigResults);

    return {
      ImportDeclaration: (node) =>
        importDeclarationFlow(
          node,
          resolver,
          filename,
          importingFileCommentedDirective,
          report,
        ),
      ImportExpression: (node) =>
        importExpressionFlow(
          node,
          resolver,
          filename,
          importingFileCommentedDirective,
          report,
        ),
      //   {
      //   // Does not operate on `import type`.
      //   if (node.importKind === "type") return;

      //   // Gets the import path as a specifier.
      //   const importPath = node.source.value;

      //   // Resolves the import path.
      //   const absoluteImportFilename =
      //     resolver.resolveFileSync(filename, importPath).path ?? null;

      //   // Does not operate on paths it could not resolve.
      //   if (!absoluteImportFilename) return;

      //   // Does not operate on paths that aren't TypeScript paths.
      //   const getTsExtensionFromFilenameResults = getTsExtensionFromFilename(
      //     absoluteImportFilename,
      //   );
      //   if (!getTsExtensionFromFilenameResults.success) return;

      //   const { tsExtension } = getTsExtensionFromFilenameResults;

      //   console.debug("Resolved import path obtained.");

      //   // Now gets the source code of the imported path. (Specific to readonly. In DFA, will simply read directives.json instead.)
      //   const getSourceCodeFromPathResults = getSourceCodeFromPath(
      //     absoluteImportFilename,
      //   );
      //   if (!getSourceCodeFromPathResults.success) return;

      //   const { sourceCode } = getSourceCodeFromPathResults;

      //   // Gets the validated commented directive of the imported file.
      //   const getCommentedDirectiveIntelReadonlyResults =
      //     getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
      //   if (!getCommentedDirectiveIntelReadonlyResults.success) return;

      //   const { commentedDirective: importedFileCommentedDirective } =
      //     getCommentedDirectiveIntelReadonlyResults;

      //   console.debug("Imported file commented directive validated.");

      //   const blockedImportRationale = /** @type {string | undefined} */ (
      //     commentedDirectives_blockedImports[importingFileCommentedDirective][
      //       importedFileCommentedDirective
      //     ]
      //   );

      //   // That's where the blocked import gets reported.
      //   if (blockedImportRationale) {
      //     console.debug("Import blocked.");
      //     return;
      //   }

      //   console.debug("Import allowed.");
      // },
    };
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
