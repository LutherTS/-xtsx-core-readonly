import {
  phrases,
  groupCommentedDirectives,
  groupReactDirectives,
} from "./groups.js";

/* phrases */

export const IN_THIS_CONTEXT = phrases._inThisContext.value;

/* commented directives */

/** @public */
export const USE_SERVER_LOGICS = groupCommentedDirectives.useServerLogics.value;
/** @public */
export const USE_CLIENT_LOGICS = groupCommentedDirectives.useClientLogics.value;
/** @public */
export const USE_AGNOSTIC_LOGICS =
  groupCommentedDirectives.useAgnosticLogics.value;
/** @public */
export const USE_SERVER_COMPONENTS =
  groupCommentedDirectives.useServerComponents.value;
/** @public */
export const USE_CLIENT_COMPONENTS =
  groupCommentedDirectives.useClientComponents.value;
/** @public */
export const USE_AGNOSTIC_COMPONENTS =
  groupCommentedDirectives.useAgnosticComponents.value;
/** @public */
export const USE_SERVER_FUNCTIONS =
  groupCommentedDirectives.useServerFunctions.value;
/** @public */
export const USE_CLIENT_CONTEXTS =
  groupCommentedDirectives.useClientContexts.value;
/** @public */
export const USE_AGNOSTIC_CONDITIONS =
  groupCommentedDirectives.useAgnosticConditions.value;
/** @public */
export const USE_AGNOSTIC_STRATEGIES =
  groupCommentedDirectives.useAgnosticStrategies.value;

/* React directives */

/** @public */
export const noDirective = null; // colocated as a bonus
/** @public */
export const USE_SERVER = groupReactDirectives.useServer.value;
/** @public */
export const USE_CLIENT = groupReactDirectives.useClient.value;
/** @public */
export const USE_AGNOSTIC = groupReactDirectives.useAgnostic.value;
