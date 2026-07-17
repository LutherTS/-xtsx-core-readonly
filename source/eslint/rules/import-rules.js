import { importRulesName } from "../constants/names/rules/index.js";

import { highlightFirstLineOfCode } from "../utilities/index.js";

import { initialFlow } from "../flows/initial.js";
import {
  importDeclarationFlow,
  importExpressionFlow,
} from "../flows/imports.js";
import {
  exportNamedDeclarationFlow,
  exportAllDeclarationFlow,
} from "../flows/exports.js";

/**
 * @typedef {import("../../types/index.js").ImportRulesRule} ImportRulesRule
 */

/* importRulesRule */

const rule = /** @type {ImportRulesRule} */ ({
  meta: {
    type: "problem",
    // The messages are:
    // - commented directive but not the right extension
    // - commented directive but not the right React directive
    // - blocked imports
    // - dissimilar exports
  },
  create: (context) => {
    const { sourceCode, filename, report } = context;
    if (!sourceCode) return; // Always makes sure that the visited file has actually valid parsable JavaScript syntax.

    const initialFlowResults = initialFlow(
      filename,
      sourceCode,
      report,
      highlightFirstLineOfCode(sourceCode),
    );
    if (!initialFlowResults.success) return {};

    const { importingFileCommentedDirective, resolver } = initialFlowResults;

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
      ExportNamedDeclaration: (node) =>
        exportNamedDeclarationFlow(
          node,
          resolver,
          filename,
          importingFileCommentedDirective,
          report,
        ),
      ExportAllDeclaration: (node) =>
        exportAllDeclarationFlow(
          node,
          resolver,
          filename,
          importingFileCommentedDirective,
          report,
        ),
    };
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
