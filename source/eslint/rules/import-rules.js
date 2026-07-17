import { importRulesName } from "../constants/names/rules/index.js";

import { highlightFirstLineOfCode } from "../utilities/index.js";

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

    const importingFileFlowResults = importingFileFlow(
      filename,
      sourceCode,
      report,
      highlightFirstLineOfCode(sourceCode),
    );
    if (!importingFileFlowResults.success) return {};

    const { importingFileCommentedDirective, resolver } =
      importingFileFlowResults;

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
    };
  },
});

export default rule;

/** @public */
export const importRulesRuleName = importRulesName;
