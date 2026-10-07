import {
  spaceOutESLintMessage,
  highlightFirstLineOfCode,
} from "@lutherts/error-handling";

import { importRulesName } from "../constants/names/rules/index.js";
import { importRulesDescription } from "../constants/descriptions/rules/index.js";
import {
  tsExtensionFailedAMessageDescription,
  reactDirectiveFailedAMessageDescription,
  blockedImportAMessageDescription,
  dissimilarExportAMessageDescription,
} from "../constants/descriptions/messages/index.js";
import {
  tsExtensionFailedMessageId,
  reactDirectiveFailedMessageId,
  blockedImportMessageId,
  dissimilarExportMessageId,
} from "../constants/ids/messages/index.js";
import {
  tsExtensionFailedDataId,
  reactDirectiveFailedDataId,
  blockedImportDataId,
  dissimilarExportDataId,
} from "../constants/ids/data/index.js";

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
 * @typedef {import("../../types/index.ts").ImportRulesRuleType} ImportRulesRule
 */

/* importRulesRule */

/**
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES
 *
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE:
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA
 *
 * @public
 */
export const importRulesRule = /** @type {ImportRulesRule} */ ({
  meta: {
    type: "problem",
    docs: {
      description: importRulesDescription,
    },
    schema: [],
    messages: {
      [tsExtensionFailedMessageId]:
        spaceOutESLintMessage(`${tsExtensionFailedAMessageDescription}
{{ ${tsExtensionFailedDataId} }}`),
      [reactDirectiveFailedMessageId]:
        spaceOutESLintMessage(`${reactDirectiveFailedAMessageDescription}
{{ ${reactDirectiveFailedDataId} }}`),
      [blockedImportMessageId]: spaceOutESLintMessage(
        `${blockedImportAMessageDescription}
{{ ${blockedImportDataId} }}`,
      ),
      [dissimilarExportMessageId]:
        spaceOutESLintMessage(`${dissimilarExportAMessageDescription}
{{ ${dissimilarExportDataId} }}`),
    },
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

export default importRulesRule;

/** @public */
export const importRulesRuleName = importRulesName;
