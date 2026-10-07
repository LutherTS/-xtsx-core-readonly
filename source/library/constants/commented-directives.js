import { composedVariablesExclusives } from "../../comment-variables/index.js";
import {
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
} from "../../comment-variables/items.js";

import { tsOriginalExtensionsSet, tsReactExtensionsSet } from "./index.js";

/* commented directives */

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
export const commentedDirectives_commentedModules = /** @type {const} */ ({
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
export const commentedDirectives_tsExtensionsSets = /** @type {const} */ ({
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
});

/* React directives (including "use agnostic") */

export const reactDirectives = /** @type {const} */ ([
  USE_SERVER,
  USE_CLIENT,
  USE_AGNOSTIC,
]);

export const reactDirectivesSet = new Set(reactDirectives);

/* commentedDirectives_reactDirectives */

/** @public */
export const commentedDirectives_reactDirectives = /** @type {const} */ ({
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
