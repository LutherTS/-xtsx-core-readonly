import { rationales } from "../../../comment-variables/groups.js";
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

export const clientComponentsCanClientLogics =
  rationales.clientComponentsClientLogics.value;
export const clientComponentsCanAgnosticLogics =
  rationales.clientComponentsAgnosticLogics.value;
export const clientComponentsCanClientComponents =
  rationales.clientComponentsClientComponents.value;
export const clientComponentsCanAgnosticComponents =
  rationales.clientComponentsAgnosticComponents.value;
export const clientComponentsCanServerFunctions =
  rationales.clientComponentsServerFunctions.value;
export const clientComponentsCanClientContexts =
  rationales.clientComponentsClientContexts.value;
export const clientComponentsCanAgnosticConditions =
  rationales.clientComponentsAgnosticConditions.value;

export const clientComponentsValidImports_validRationales =
  /** @type {const} */ ({
    [USE_CLIENT_LOGICS]: clientComponentsCanClientLogics,
    [USE_AGNOSTIC_LOGICS]: clientComponentsCanAgnosticLogics,
    [USE_CLIENT_COMPONENTS]: clientComponentsCanClientComponents,
    [USE_AGNOSTIC_COMPONENTS]: clientComponentsCanAgnosticComponents,
    [USE_SERVER_FUNCTIONS]: clientComponentsCanServerFunctions,
    [USE_CLIENT_CONTEXTS]: clientComponentsCanClientContexts,
    [USE_AGNOSTIC_CONDITIONS]: clientComponentsCanAgnosticConditions,
  });

/* invalid */

export const clientComponentsCannotServerLogics =
  rationales.clientComponentsServerLogics.value;
export const clientComponentsCannotServerComponents =
  rationales.clientComponentsServerComponents.value;
export const clientComponentsCannotAgnosticStrategies =
  rationales.clientComponentsAgnosticStrategies.value;

export const clientComponentsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: makeSpecificViolationMessage(
      USE_CLIENT_COMPONENTS,
      USE_SERVER_LOGICS,
      clientComponentsCannotServerLogics,
    ),
    [USE_SERVER_COMPONENTS]: makeSpecificViolationMessage(
      USE_CLIENT_COMPONENTS,
      USE_SERVER_COMPONENTS,
      clientComponentsCannotServerComponents,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_CLIENT_COMPONENTS,
      USE_AGNOSTIC_STRATEGIES,
      clientComponentsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const clientComponentsImports_rationales = /** @type {const} */ ({
  ...clientComponentsInvalidImports_invalidRationales,
  ...clientComponentsValidImports_validRationales,
});
