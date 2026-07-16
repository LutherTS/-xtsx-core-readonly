import { getSourceCodeFromPath } from "get-sourcecode";

import { getTsconfig } from "get-tsconfig";

import { importRulesName } from "../constants/names/rules/index.js";

import {
  getTsExtensionFromFilename,
  makeResolver,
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
    if (!sourceCode) return; // Always makes sure that the visited file has actually valid parsable JavaScript syntax.
    console.debug("filename is:", filename);

    // Ensures to work only on TypeScript files.
    // Technically this can be configured in the ESLint config itself, but the rule need to verify it independently.
    const getTsExtensionFromFilenameResults =
      getTsExtensionFromFilename(filename);
    if (!getTsExtensionFromFilenameResults.success) return {};

    const { tsExtension } = getTsExtensionFromFilenameResults;
    console.debug("tsExtension is:", tsExtension);

    // Also makes sure there's an actual governing tsconfig.json.
    const tsconfigResults = getTsconfig(filename);
    if (!tsconfigResults) return {};

    // Gets the validated commented directive.
    const getCommentedDirectiveIntelReadonlyResults =
      getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
    if (!getCommentedDirectiveIntelReadonlyResults.success) return {};

    const { commentedDirective } = getCommentedDirectiveIntelReadonlyResults;
    console.debug("commentedDirective is:", commentedDirective);

    console.debug("Importing file commented directive validated.");

    // Makes the resolver to resolve import paths.
    const resolver = makeResolver(tsconfigResults);

    return {
      ImportDeclaration: (node) => {
        // Does not operate on `import type`.
        if (node.importKind === "type") return;

        // Gets the import path as a specifier.
        const importPath = node.source.value;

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

        // Now gets the source code of the imported path. (Specific to readonly. In DFA, will simply read directives.json instead.)
        const getSourceCodeFromPathResults = getSourceCodeFromPath(
          absoluteImportFilename,
        );
        if (!getSourceCodeFromPathResults.success) return;

        const { sourceCode } = getSourceCodeFromPathResults;

        // Gets the validated commented directive of the imported file.
        const getCommentedDirectiveIntelReadonlyResults =
          getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
        if (!getCommentedDirectiveIntelReadonlyResults.success) return;

        const { commentedDirective } =
          getCommentedDirectiveIntelReadonlyResults;
        console.debug("commentedDirective is:", commentedDirective);

        console.debug("Imported file commented directive validated.");
      },
    };
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
