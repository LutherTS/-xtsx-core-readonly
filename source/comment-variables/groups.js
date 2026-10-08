import { resolvedConfigData as commentVariablesData } from "../../comments.config.mjs";

/* runtimeVariables */

const runtimeVariables =
  commentVariablesData.en.composedVariablesExclusives.runtimeVariables;

/* directives */

export const groupCommentedDirectives = runtimeVariables.commentedDirectives;
export const groupReactDirectives = runtimeVariables.reactDirectives;

/* modules */

export const modules = runtimeVariables.modules;

/* rationales */

export const rationales = runtimeVariables.rationales;
