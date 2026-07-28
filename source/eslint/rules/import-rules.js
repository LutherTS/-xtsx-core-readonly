import { spaceOutESLintMessage } from "@lutherts/error-handling";

import { messageIds } from "../../comment-variables/index.js";

import { importRulesName } from "../constants/names/rules/index.js";
import { importRulesDescription } from "../constants/descriptions/rules/index.js";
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

import { highlightFirstLineOfCode } from "../utilities/index.js"; // to be publicly exported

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
 * @typedef {import("../../types/index.ts").ImportRulesRule} ImportRulesRule
 */

/* importRulesRule */

/**
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES
 *
 * $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE:
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILEDMESSAGEIDA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILEDMESSAGEIDA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORTMESSAGEIDA
 * - `$COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT`: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORTMESSAGEIDA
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
        spaceOutESLintMessage(`${messageIds.tsExtensionFailedMessageIdA.value}
{{ ${tsExtensionFailedDataId} }}`),
      [reactDirectiveFailedMessageId]:
        spaceOutESLintMessage(`${messageIds.reactDirectiveFailedMessageIdA.value}
{{ ${reactDirectiveFailedDataId} }}`),
      [blockedImportMessageId]: spaceOutESLintMessage(
        `${messageIds.blockedImportMessageIdA.value}
{{ ${blockedImportDataId} }}`,
      ),
      [dissimilarExportMessageId]:
        spaceOutESLintMessage(`${messageIds.dissimilarExportMessageIdA.value}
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
