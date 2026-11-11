import {
  modules,
  shortNames,
  longNames,
} from "../../comment-variables/groups.js";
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
  [USE_SERVER_LOGICS]: modules.useServerLogics.value,
  [USE_CLIENT_LOGICS]: modules.useClientLogics.value,
  [USE_AGNOSTIC_LOGICS]: modules.useAgnosticLogics.value,
  [USE_SERVER_COMPONENTS]: modules.useServerComponents.value,
  [USE_CLIENT_COMPONENTS]: modules.useClientComponents.value,
  [USE_AGNOSTIC_COMPONENTS]: modules.useAgnosticComponents.value,
  [USE_SERVER_FUNCTIONS]: modules.useServerFunctions.value,
  [USE_CLIENT_CONTEXTS]: modules.useClientContexts.value,
  [USE_AGNOSTIC_CONDITIONS]: modules.useAgnosticConditions.value,
  [USE_AGNOSTIC_STRATEGIES]: modules.useAgnosticStrategies.value,
});

/* commentedDirectives_names */

/** @public */
export const commentedDirectives_shortNames = /** @type {const} */ ({
  [USE_SERVER_LOGICS]: shortNames.useServerLogics.value,
  [USE_CLIENT_LOGICS]: shortNames.useClientLogics.value,
  [USE_AGNOSTIC_LOGICS]: shortNames.useAgnosticLogics.value,
  [USE_SERVER_COMPONENTS]: shortNames.useServerComponents.value,
  [USE_CLIENT_COMPONENTS]: shortNames.useClientComponents.value,
  [USE_AGNOSTIC_COMPONENTS]: shortNames.useAgnosticComponents.value,
  [USE_SERVER_FUNCTIONS]: shortNames.useServerFunctions.value,
  [USE_CLIENT_CONTEXTS]: shortNames.useClientContexts.value,
  [USE_AGNOSTIC_CONDITIONS]: shortNames.useAgnosticConditions.value,
  [USE_AGNOSTIC_STRATEGIES]: shortNames.useAgnosticStrategies.value,
});

/** @public */
export const commentedDirectives_longNames = /** @type {const} */ ({
  [USE_SERVER_LOGICS]: longNames.useServerLogics.value,
  [USE_CLIENT_LOGICS]: longNames.useClientLogics.value,
  [USE_AGNOSTIC_LOGICS]: longNames.useAgnosticLogics.value,
  [USE_SERVER_COMPONENTS]: longNames.useServerComponents.value,
  [USE_CLIENT_COMPONENTS]: longNames.useClientComponents.value,
  [USE_AGNOSTIC_COMPONENTS]: longNames.useAgnosticComponents.value,
  [USE_SERVER_FUNCTIONS]: longNames.useServerFunctions.value,
  [USE_CLIENT_CONTEXTS]: longNames.useClientContexts.value,
  [USE_AGNOSTIC_CONDITIONS]: longNames.useAgnosticConditions.value,
  [USE_AGNOSTIC_STRATEGIES]: longNames.useAgnosticStrategies.value,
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
