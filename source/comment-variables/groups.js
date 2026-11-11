import { resolvedConfigData as commentVariablesData } from "../../comments.config.mjs";

/* runtimeVariables */

const runtimeVariables =
  commentVariablesData.en.composedVariablesExclusives.runtimeVariables;

/* phrases */

export const phrases = runtimeVariables.phrases;

/* directives */

export const groupCommentedDirectives = runtimeVariables.commentedDirectives;
export const groupReactDirectives = runtimeVariables.reactDirectives;

/* modules */

export const modules = runtimeVariables.modules;

/* names */

export const shortNames = runtimeVariables.shortNames;
export const longNames = runtimeVariables.longNames;

/* rationales */

export const rationales = runtimeVariables.rationales;

/* ESLint messages */

export const tsExtensionsMessages = runtimeVariables.tsExtensionsMessages;
export const reactDirectivesMessages = runtimeVariables.reactDirectivesMessages;
export const dissimilarExportMessages =
  runtimeVariables.dissimilarExportMessages;
