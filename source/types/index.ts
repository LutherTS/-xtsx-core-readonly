import type { TSESLint } from "@typescript-eslint/utils";

import {
  commentedDirectives,
  reactDirectives,
} from "../library/constants/commented-directives.js";

export type CommentedDirective = (typeof commentedDirectives)[number];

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

export type ImportRulesRule = RuleModule;

export type { SourceCode } from "eslint";

export type ReactDirective = (typeof reactDirectives)[number];
