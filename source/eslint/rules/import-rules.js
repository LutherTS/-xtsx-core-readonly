import ts from "typescript";

// import { resolver } from "../constants/index.js";
import { importRulesName } from "../constants/names/rules/index.js";

import { getTsExtensionFromFilename } from "../utilities/index.js";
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

    // Gets the validated commented directive.
    const getCommentedDirectiveIntelReadonlyResults =
      getCommentedDirectiveIntelReadonly(sourceCode, tsExtension);
    if (!getCommentedDirectiveIntelReadonlyResults.success) return {};

    const { commentedDirective, reactDirective } =
      getCommentedDirectiveIntelReadonlyResults;
    console.debug("commentedDirective is:", commentedDirective);
    console.debug("reactDirective is:", reactDirective);

    console.debug("Commented directive validated.");

    // Find tsconfig.json file
    const tsconfigPath = ts.findConfigFile(
      context.cwd,
      tsSys.fileExists,
      "tsconfig.json",
    );
    if (!tsconfigPath) return {};

    console.debug("tsconfigPath is:", tsconfigPath);

    return {
      ImportDeclaration: (node) => {
        // Does not operate on `import type`.
        if (node.importKind === "type") return;

        // Gets the import path as a specifier.
        // const importPath = node.source.value;

        // Resolves the import path.
        // const resolveResults = resolver.resolveFileSync(filename, importPath);
        // console.debug("resolveResults are:", resolveResults);
        // const resolvedImportPath =
        //   resolver.resolveFileSync(filename, importPath).path ?? null;
        // console.debug("resolvedImportPath is:", resolvedImportPath);
      },
    };
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
