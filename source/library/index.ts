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
  commentedDirectives,
  commentedDirectivesSet,
  commentedDirectives_commentedModules,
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
  validateCommentedDirectiveWithTsExtension,
  validateCommentedDirectiveWithReactDirective,
  makeResolver,
  highlightFirstLineOfCode,
} from "../eslint/utilities/index.js";

export { commentVariablesData } from "../comment-variables/public.js";
