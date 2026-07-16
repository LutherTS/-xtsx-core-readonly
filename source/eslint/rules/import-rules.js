import path from "path";

import { getTsconfig } from "get-tsconfig";
import { ResolverFactory } from "oxc-resolver";

import { tsExtensions } from "../../library/constants/index.js";

import { importRulesName } from "../constants/names/rules/index.js";

import { getTsExtensionFromFilename } from "../utilities/index.js";
import { getCommentedDirectiveIntelReadonly } from "../utilities/get-cd-intel-readonly.js";
import { getSourceCodeFromPath } from "get-sourcecode";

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

    // Retrieves the paths from the governing tsconfig.json.
    const paths = tsconfigResults.config.compilerOptions?.paths ?? {};

    // Dynamically creates the resolver for the rule.
    const tsconfigDirectoryPath = path.dirname(tsconfigResults.path);
    const absoluteTsConfigPaths = Object.entries(paths).reduce(
      (acc, [alias, targets]) => {
        acc[alias] = targets.map((p) => path.resolve(tsconfigDirectoryPath, p));
        return acc;
      },
      /** @type {Record<string, string[]>} */ ({}),
    );

    const resolver = new ResolverFactory({
      extensions: tsExtensions, // needed to resolve TypeScript files (now only checks the commented directives of TS files)
      alias: absoluteTsConfigPaths, // needed to resolve aliased imports
      modules: [], // voluntarily ignoring "node_modules"
    });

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
