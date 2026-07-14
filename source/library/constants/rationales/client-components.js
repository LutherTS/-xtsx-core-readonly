import { composedVariablesExclusives } from "../../../comment-variables/index.js";

import { makeSpecificViolationMessage } from "../../utilities/index.js";

import {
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
} from "../index.js";

/* valid */

export const clientComponentsClientLogics =
  composedVariablesExclusives.clientComponentsClientLogics.value;
export const clientComponentsAgnosticLogics =
  composedVariablesExclusives.clientComponentsAgnosticLogics.value;
export const clientComponentsClientComponents =
  composedVariablesExclusives.clientComponentsClientComponents.value;
export const clientComponentsAgnosticComponents =
  composedVariablesExclusives.clientComponentsAgnosticComponents.value;
export const clientComponentsServerFunctions =
  composedVariablesExclusives.clientComponentsServerFunctions.value;
export const clientComponentsClientContexts =
  composedVariablesExclusives.clientComponentsClientContexts.value;
export const clientComponentsAgnosticConditions =
  composedVariablesExclusives.clientComponentsAgnosticConditions.value;

export const clientComponentsValidImports_validRationales = Object.freeze({
  [USE_CLIENT_LOGICS]: clientComponentsClientLogics,
  [USE_AGNOSTIC_LOGICS]: clientComponentsAgnosticLogics,
  [USE_CLIENT_COMPONENTS]: clientComponentsClientComponents,
  [USE_AGNOSTIC_COMPONENTS]: clientComponentsAgnosticComponents,
  [USE_SERVER_FUNCTIONS]: clientComponentsServerFunctions,
  [USE_CLIENT_CONTEXTS]: clientComponentsClientContexts,
  [USE_AGNOSTIC_CONDITIONS]: clientComponentsAgnosticConditions,
});

/* invalid */

export const clientComponentsServerLogics =
  composedVariablesExclusives.clientComponentsServerLogics.value;
export const clientComponentsServerComponents =
  composedVariablesExclusives.clientComponentsServerComponents.value;
export const clientComponentsAgnosticStrategies =
  composedVariablesExclusives.clientComponentsAgnosticStrategies.value;

export const clientComponentsInvalidImports_invalidRationales = Object.freeze({
  [USE_SERVER_LOGICS]: makeSpecificViolationMessage(
    USE_CLIENT_COMPONENTS,
    USE_SERVER_LOGICS,
    clientComponentsServerLogics,
  ),
  [USE_SERVER_COMPONENTS]: makeSpecificViolationMessage(
    USE_CLIENT_COMPONENTS,
    USE_SERVER_COMPONENTS,
    clientComponentsServerComponents,
  ),
  [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
    USE_CLIENT_COMPONENTS,
    USE_AGNOSTIC_STRATEGIES,
    clientComponentsAgnosticStrategies,
  ),
});

/* merged */

export const clientComponentsImports_rationales = Object.freeze({
  ...clientComponentsInvalidImports_invalidRationales,
  ...clientComponentsValidImports_validRationales,
});
