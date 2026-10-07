import { composedVariablesExclusives } from "../../../comment-variables/index.js";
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
} from "../../../comment-variables/items.js";

import { makeSpecificViolationMessage } from "../../utilities/index.js";

/* valid */

export const serverFunctionsCanServerLogics =
  composedVariablesExclusives.serverFunctionsServerLogics.value;
export const serverFunctionsCanAgnosticLogics =
  composedVariablesExclusives.serverFunctionsAgnosticLogics.value;
export const serverFunctionsCanServerFunctions =
  composedVariablesExclusives.serverFunctionsServerFunctions.value;

export const serverFunctionsValidImports_validRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: serverFunctionsCanServerLogics,
    [USE_AGNOSTIC_LOGICS]: serverFunctionsCanAgnosticLogics,
    [USE_SERVER_FUNCTIONS]: serverFunctionsCanServerFunctions,
  });

/* invalid */

export const serverFunctionsCannotClientLogics =
  composedVariablesExclusives.serverFunctionsClientLogics.value;
export const serverFunctionsCannotServerComponents =
  composedVariablesExclusives.serverFunctionsServerComponents.value;
export const serverFunctionsCannotClientComponents =
  composedVariablesExclusives.serverFunctionsClientComponents.value;
export const serverFunctionsCannotAgnosticComponents =
  composedVariablesExclusives.serverFunctionsAgnosticComponents.value;
export const serverFunctionsCannotClientContexts =
  composedVariablesExclusives.serverFunctionsClientContexts.value;
export const serverFunctionsCannotAgnosticConditions =
  composedVariablesExclusives.serverFunctionsAgnosticConditions.value;
export const serverFunctionsCannotAgnosticStrategies =
  composedVariablesExclusives.serverFunctionsAgnosticStrategies.value;

export const serverFunctionsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_CLIENT_LOGICS]: makeSpecificViolationMessage(
      USE_SERVER_FUNCTIONS,
      USE_CLIENT_LOGICS,
      serverFunctionsCannotClientLogics,
    ),
    [USE_SERVER_COMPONENTS]: makeSpecificViolationMessage(
      USE_SERVER_FUNCTIONS,
      USE_SERVER_COMPONENTS,
      serverFunctionsCannotServerComponents,
    ),
    [USE_CLIENT_COMPONENTS]: makeSpecificViolationMessage(
      USE_SERVER_FUNCTIONS,
      USE_CLIENT_COMPONENTS,
      serverFunctionsCannotClientComponents,
    ),
    [USE_AGNOSTIC_COMPONENTS]: makeSpecificViolationMessage(
      USE_SERVER_FUNCTIONS,
      USE_AGNOSTIC_COMPONENTS,
      serverFunctionsCannotAgnosticComponents,
    ),
    [USE_CLIENT_CONTEXTS]: makeSpecificViolationMessage(
      USE_SERVER_FUNCTIONS,
      USE_CLIENT_CONTEXTS,
      serverFunctionsCannotClientContexts,
    ),
    [USE_AGNOSTIC_CONDITIONS]: makeSpecificViolationMessage(
      USE_SERVER_FUNCTIONS,
      USE_AGNOSTIC_CONDITIONS,
      serverFunctionsCannotAgnosticConditions,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_SERVER_FUNCTIONS,
      USE_AGNOSTIC_STRATEGIES,
      serverFunctionsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const serverFunctionsImports_rationales = /** @type {const} */ ({
  ...serverFunctionsInvalidImports_invalidRationales,
  ...serverFunctionsValidImports_validRationales,
});
