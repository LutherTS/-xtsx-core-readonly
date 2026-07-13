import { composedVariablesExclusives } from "../../comment-variables/index.js";

/* commented directives */

/** @public */
export const USE_SERVER_LOGICS =
  composedVariablesExclusives.useServerLogics.value;
/** @public */
export const USE_CLIENT_LOGICS =
  composedVariablesExclusives.useClientLogics.value;
/** @public */
export const USE_AGNOSTIC_LOGICS =
  composedVariablesExclusives.useAgnosticLogics.value;
/** @public */
export const USE_SERVER_COMPONENTS =
  composedVariablesExclusives.useServerComponents.value;
/** @public */
export const USE_CLIENT_COMPONENTS =
  composedVariablesExclusives.useClientComponents.value;
/** @public */
export const USE_AGNOSTIC_COMPONENTS =
  composedVariablesExclusives.useAgnosticComponents.value;
/** @public */
export const USE_SERVER_FUNCTIONS =
  composedVariablesExclusives.useServerFunctions.value;
/** @public */
export const USE_CLIENT_CONTEXTS =
  composedVariablesExclusives.useClientContexts.value;
/** @public */
export const USE_AGNOSTIC_CONDITIONS =
  composedVariablesExclusives.useAgnosticConditions.value;
/** @public */
export const USE_AGNOSTIC_STRATEGIES =
  composedVariablesExclusives.useAgnosticStrategies.value;

/** @public */
export const commentedDirectives = /** @type {const} */ ([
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
]);
/** @public */
export const commentedDirectivesSet = new Set(commentedDirectives);
