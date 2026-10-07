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

export const clientContextsCanClientLogics =
  composedVariablesExclusives.clientContextsClientLogics.value;
export const clientContextsCanAgnosticLogics =
  composedVariablesExclusives.clientContextsAgnosticLogics.value;
export const clientContextsCanClientComponents =
  composedVariablesExclusives.clientContextsClientComponents.value;
export const clientContextsCanAgnosticComponents =
  composedVariablesExclusives.clientContextsAgnosticComponents.value;
export const clientContextsCanServerFunctions =
  composedVariablesExclusives.clientContextsServerFunctions.value;
export const clientContextsCanClientContexts =
  composedVariablesExclusives.clientContextsClientContexts.value;
export const clientContextsCanAgnosticConditions =
  composedVariablesExclusives.clientContextsAgnosticConditions.value;

export const clientContextsValidImports_validRationales =
  /** @type {const} */ ({
    [USE_CLIENT_LOGICS]: clientContextsCanClientLogics,
    [USE_AGNOSTIC_LOGICS]: clientContextsCanAgnosticLogics,
    [USE_CLIENT_COMPONENTS]: clientContextsCanClientComponents,
    [USE_AGNOSTIC_COMPONENTS]: clientContextsCanAgnosticComponents,
    [USE_SERVER_FUNCTIONS]: clientContextsCanServerFunctions,
    [USE_CLIENT_CONTEXTS]: clientContextsCanClientContexts,
    [USE_AGNOSTIC_CONDITIONS]: clientContextsCanAgnosticConditions,
  });

/* invalid */

export const clientContextsCannotServerLogics =
  composedVariablesExclusives.clientContextsServerLogics.value;
export const clientContextsCannotServerComponents =
  composedVariablesExclusives.clientContextsServerComponents.value;
export const clientContextsCannotAgnosticStrategies =
  composedVariablesExclusives.clientContextsAgnosticStrategies.value;

export const clientContextsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: makeSpecificViolationMessage(
      USE_CLIENT_CONTEXTS,
      USE_SERVER_LOGICS,
      clientContextsCannotServerLogics,
    ),
    [USE_SERVER_COMPONENTS]: makeSpecificViolationMessage(
      USE_CLIENT_CONTEXTS,
      USE_SERVER_COMPONENTS,
      clientContextsCannotServerComponents,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_CLIENT_CONTEXTS,
      USE_AGNOSTIC_STRATEGIES,
      clientContextsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const clientContextsImports_rationales = /** @type {const} */ ({
  ...clientContextsInvalidImports_invalidRationales,
  ...clientContextsValidImports_validRationales,
});
