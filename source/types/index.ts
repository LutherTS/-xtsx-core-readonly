import type { TSESLint } from "@typescript-eslint/utils";
import type { getTsconfig } from "get-tsconfig";

import type { jsExtensions, tsExtensions } from "../library/constants/index.js";
import type {
  commentedDirectives,
  reactDirectives,
} from "../library/constants/commented-directives.js";

export type JsExtension = (typeof jsExtensions)[number];

export type TsExtension = (typeof tsExtensions)[number];

/** @public */
export type CommentedDirective = (typeof commentedDirectives)[number]; // (I still need to update `comvar doc` for this.)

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

export type ReactDirectiveWithNull = ReactDirective | null;

export type TsconfigResults = NonNullable<ReturnType<typeof getTsconfig>>;
