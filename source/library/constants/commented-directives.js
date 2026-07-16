import { composedVariablesExclusives } from "../../comment-variables/index.js";

import { tsOriginalExtensionsSet, tsReactExtensionsSet } from "./index.js";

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

/* commentedDirectives_commentedModules */

/** @public */
export const commentedDirectives_commentedModules = Object.freeze({
  [USE_SERVER_LOGICS]: composedVariablesExclusives.serverLogicsModule.value,
  [USE_CLIENT_LOGICS]: composedVariablesExclusives.clientLogicsModule.value,
  [USE_AGNOSTIC_LOGICS]: composedVariablesExclusives.agnosticLogicsModule.value,
  [USE_SERVER_COMPONENTS]:
    composedVariablesExclusives.serverComponentsModule.value,
  [USE_CLIENT_COMPONENTS]:
    composedVariablesExclusives.clientComponentsModule.value,
  [USE_AGNOSTIC_COMPONENTS]:
    composedVariablesExclusives.agnosticComponentsModule.value,
  [USE_SERVER_FUNCTIONS]:
    composedVariablesExclusives.serverFunctionsModule.value,
  [USE_CLIENT_CONTEXTS]: composedVariablesExclusives.clientContextsModule.value,
  [USE_AGNOSTIC_CONDITIONS]:
    composedVariablesExclusives.agnosticConditionsModule.value,
  [USE_AGNOSTIC_STRATEGIES]:
    composedVariablesExclusives.agnosticStrategiesModule.value,
});

/* commentedDirectives_tsExtensionsSets */

/** @public */
export const commentedDirectives_tsExtensionsSets = Object.freeze({
  [USE_SERVER_LOGICS]: tsOriginalExtensionsSet,
  [USE_CLIENT_LOGICS]: tsOriginalExtensionsSet,
  [USE_AGNOSTIC_LOGICS]: tsOriginalExtensionsSet,
  [USE_SERVER_COMPONENTS]: tsReactExtensionsSet,
  [USE_CLIENT_COMPONENTS]: tsReactExtensionsSet,
  [USE_AGNOSTIC_COMPONENTS]: tsReactExtensionsSet,
  [USE_SERVER_FUNCTIONS]: tsOriginalExtensionsSet,
  [USE_CLIENT_CONTEXTS]: tsReactExtensionsSet,
  [USE_AGNOSTIC_CONDITIONS]: tsReactExtensionsSet,
  [USE_AGNOSTIC_STRATEGIES]: tsReactExtensionsSet,
}); // If the value is `true`, the extension of the commented module must end with `"x"`, making it JSX-enabled with write access to React components. If it's `false`, the extension of the commented module must NOT end with `"x"`, being focused on logics and functions while excluding write access to React components.

/* React directives (including "use agnostic") */

/** @public */
export const noDirective = null;
/** @public */
export const USE_SERVER = composedVariablesExclusives.useServer.value;
/** @public */
export const USE_CLIENT = composedVariablesExclusives.useClient.value;
/** @public */
export const USE_AGNOSTIC = composedVariablesExclusives.useAgnostic.value;

export const reactDirectives = /** @type {const} */ ([
  USE_SERVER,
  USE_CLIENT,
  USE_AGNOSTIC,
]);

export const reactDirectivesSet = new Set(reactDirectives);

/* commentedDirectives_reactDirectives */

/** @public */
export const commentedDirectives_reactDirectives = Object.freeze({
  [USE_SERVER_LOGICS]: noDirective,
  [USE_CLIENT_LOGICS]: USE_CLIENT,
  [USE_AGNOSTIC_LOGICS]: USE_AGNOSTIC,
  [USE_SERVER_COMPONENTS]: noDirective,
  [USE_CLIENT_COMPONENTS]: USE_CLIENT,
  [USE_AGNOSTIC_COMPONENTS]: USE_AGNOSTIC,
  [USE_SERVER_FUNCTIONS]: USE_SERVER,
  [USE_CLIENT_CONTEXTS]: USE_CLIENT,
  [USE_AGNOSTIC_CONDITIONS]: noDirective,
  [USE_AGNOSTIC_STRATEGIES]: noDirective,
});
