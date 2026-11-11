/* primary exports */

export {
  dfaReadonlyPlugin,
  dfaReadonlyPluginName,
} from "../eslint/plugins/dfa-readonly.js";

export { dfaReadonlyConfig } from "../eslint/configs/dfa-readonly.js";

export {
  importRulesRule,
  importRulesRuleName,
} from "../eslint/rules/import-rules.js";

/* secondary exports */

export {
  // commented directives
  USE_SERVER_LOGICS,
  USE_CLIENT_LOGICS,
  USE_AGNOSTIC_LOGICS,
  USE_SERVER_COMPONENTS,
  USE_CLIENT_COMPONENTS,
  USE_AGNOSTIC_COMPONENTS,
  USE_SERVER_FUNCTIONS,
  USE_CLIENT_CONTEXTS,
  USE_AGNOSTIC_CONDITIONS,
  USE_AGNOSTIC_STRATEGIES,
  // React directives
  noDirective,
  USE_SERVER,
  USE_CLIENT,
  USE_AGNOSTIC,
} from "../comment-variables/items.js";

export {
  jsExtensions,
  jsExtensionsSet,
  tsOriginalExtensions,
  tsOriginalExtensionsSet,
  tsReactExtensions,
  tsReactExtensionsSet,
  tsExtensions,
  tsExtensionsSet,
} from "./constants/index.js";

export {
  commentedDirectives,
  commentedDirectivesSet,
  commentedDirectives_commentedModules,
  commentedDirectives_shortNames,
  commentedDirectives_longNames,
  commentedDirectives_tsExtensionsSets,
  commentedDirectives_reactDirectives,
} from "./constants/commented-directives.js";

export {
  commentedDirectives_allowedImports,
  commentedDirectives_blockedImports,
  commentedDirectives_rationales,
} from "./constants/rationales/index.js";

export { makeSpecificViolationMessage } from "./utilities/index.js";

export {
  getTsExtensionFromFilename,
  getCommentedDirectiveFromSourceCode,
  getReactDirectiveFromSourceCode,
  validateCommentedDirective,
  makeResolver,
  getAbsoluteTsConfigPaths,
  makeResolverFromAbsoluteTsConfigPaths,
  handleDissimilarExport,
} from "../eslint/utilities/index.js";

export { commentVariablesData } from "../comment-variables/public.js";

export type {
  TsExtension,
  CommentedDirective,
  ReactDirective,
  ReactDirectiveWithNull,
  CommentedModule,
} from "../types/index.ts";
