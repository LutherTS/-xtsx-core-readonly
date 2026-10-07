import type { TSESLint, TSESTree } from "@typescript-eslint/utils";
import type { getTsconfig } from "get-tsconfig";
import type { RuleTester, Linter, ESLint } from "eslint";

import type { jsExtensions, tsExtensions } from "../library/constants/index.js";
import type {
  commentedDirectives,
  reactDirectives,
} from "../library/constants/commented-directives.js";

import type {
  tsExtensionFailedMessageId,
  reactDirectiveFailedMessageId,
  blockedImportMessageId,
  dissimilarExportMessageId,
} from "../eslint/constants/ids/messages/index.js";
import type { importRulesDescription } from "../eslint/constants/descriptions/rules/index.js";

import type { importRulesRuleName } from "../eslint/rules/import-rules.js";

export type JsExtension = (typeof jsExtensions)[number];

export type TsExtension = (typeof tsExtensions)[number];

/** @public */
export type CommentedDirective = (typeof commentedDirectives)[number]; // (Not in public use yet. I'll still need to update `comvar doc` for this. For types and for interfaces. But that will be in the far, far, future...) // DONE.

export type RuleMessageIds<T extends string = string> = T;

export type RuleOptions<T extends unknown[] = []> = T;

export type RuleDocs<T extends string = string> = {
  description: T;
};

export type RuleModule<
  T extends string = string,
  U extends unknown[] = [],
  V extends string = string,
> = TSESLint.RuleModule<RuleMessageIds<T>, RuleOptions<U>, RuleDocs<V>>;

type ImportRulesMessageId =
  | typeof tsExtensionFailedMessageId
  | typeof reactDirectiveFailedMessageId
  | typeof blockedImportMessageId
  | typeof dissimilarExportMessageId;

type ImportRulesOptions = [];

type ImportRulesDescription = typeof importRulesDescription;

export type ImportRulesRuleType = RuleModule<
  ImportRulesMessageId,
  ImportRulesOptions,
  ImportRulesDescription
>;

export type ImportRulesRuleNameType = typeof importRulesRuleName;

export type ReportDescriptor<T extends string = string> =
  TSESLint.ReportDescriptor<RuleMessageIds<T>>;

export type ImportRulesReport = (
  descriptor: ReportDescriptor<ImportRulesMessageId>,
) => void;

export type { SourceCode } from "eslint";

export type ReactDirective = (typeof reactDirectives)[number];

export type ReactDirectiveWithNull = ReactDirective | null;

export type TsconfigResults = NonNullable<ReturnType<typeof getTsconfig>>;

export type ImportDeclaration = TSESTree.ImportDeclaration;

export type ImportExpression = TSESTree.ImportExpression;

export type { ResolverFactory } from "oxc-resolver";

export type SourceLocation = TSESTree.SourceLocation;

export type ExportNamedDeclaration = TSESTree.ExportNamedDeclaration;

export type ExportAllDeclaration = TSESTree.ExportAllDeclaration;

export type ValidTestCase = RuleTester.ValidTestCase;

export type InvalidTestCase = RuleTester.InvalidTestCase;

export type Plugin = ESLint.Plugin;

export type Config = Linter.Config;
