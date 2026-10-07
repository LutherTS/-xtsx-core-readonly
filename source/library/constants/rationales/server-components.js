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

export const serverComponentsCanServerLogics =
  composedVariablesExclusives.serverComponentsServerLogics.value;
export const serverComponentsCanAgnosticLogics =
  composedVariablesExclusives.serverComponentsAgnosticLogics.value;
export const serverComponentsCanServerComponents =
  composedVariablesExclusives.serverComponentsServerComponents.value;
export const serverComponentsCanClientComponents =
  composedVariablesExclusives.serverComponentsClientComponents.value;
export const serverComponentsCanAgnosticComponents =
  composedVariablesExclusives.serverComponentsAgnosticComponents.value;
export const serverComponentsCanServerFunctions =
  composedVariablesExclusives.serverComponentsServerFunctions.value;
export const serverComponentsCanClientContexts =
  composedVariablesExclusives.serverComponentsClientContexts.value;
export const serverComponentsCanAgnosticConditions =
  composedVariablesExclusives.serverComponentsAgnosticConditions.value;

export const serverComponentsValidImports_validRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: serverComponentsCanServerLogics,
    [USE_AGNOSTIC_LOGICS]: serverComponentsCanAgnosticLogics,
    [USE_SERVER_COMPONENTS]: serverComponentsCanServerComponents,
    [USE_CLIENT_COMPONENTS]: serverComponentsCanClientComponents,
    [USE_AGNOSTIC_COMPONENTS]: serverComponentsCanAgnosticComponents,
    [USE_SERVER_FUNCTIONS]: serverComponentsCanServerFunctions,
    [USE_CLIENT_CONTEXTS]: serverComponentsCanClientContexts,
    [USE_AGNOSTIC_CONDITIONS]: serverComponentsCanAgnosticConditions,
  });

/* invalid */

export const serverComponentsCannotClientLogics =
  composedVariablesExclusives.serverComponentsClientLogics.value;
export const serverComponentsCannotAgnosticStrategies =
  composedVariablesExclusives.serverComponentsAgnosticStrategies.value;

export const serverComponentsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_CLIENT_LOGICS]: makeSpecificViolationMessage(
      USE_SERVER_COMPONENTS,
      USE_CLIENT_LOGICS,
      serverComponentsCannotClientLogics,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_SERVER_COMPONENTS,
      USE_AGNOSTIC_STRATEGIES,
      serverComponentsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const serverComponentsImports_rationales = /** @type {const} */ ({
  ...serverComponentsInvalidImports_invalidRationales,
  ...serverComponentsValidImports_validRationales,
});
