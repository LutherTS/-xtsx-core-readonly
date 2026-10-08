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

export const agnosticComponentsCanAgnosticLogics =
  rationales.agnosticComponentsAgnosticLogics.value;
export const agnosticComponentsCanClientComponents =
  rationales.agnosticComponentsClientComponents.value;
export const agnosticComponentsCanAgnosticComponents =
  rationales.agnosticComponentsAgnosticComponents.value;
export const agnosticComponentsCanServerFunctions =
  rationales.agnosticComponentsServerFunctions.value;
export const agnosticComponentsCanClientContexts =
  rationales.agnosticComponentsClientContexts.value;

export const agnosticComponentsValidImports_validRationales =
  /** @type {const} */ ({
    [USE_AGNOSTIC_LOGICS]: agnosticComponentsCanAgnosticLogics,
    [USE_CLIENT_COMPONENTS]: agnosticComponentsCanClientComponents,
    [USE_AGNOSTIC_COMPONENTS]: agnosticComponentsCanAgnosticComponents,
    [USE_SERVER_FUNCTIONS]: agnosticComponentsCanServerFunctions,
    [USE_CLIENT_CONTEXTS]: agnosticComponentsCanClientContexts,
  });

/* invalid */

export const agnosticComponentsCannotServerLogics =
  rationales.agnosticComponentsServerLogics.value;
export const agnosticComponentsCannotClientLogics =
  rationales.agnosticComponentsClientLogics.value;
export const agnosticComponentsCannotServerComponents =
  rationales.agnosticComponentsServerComponents.value;
export const agnosticComponentsCannotAgnosticConditions =
  rationales.agnosticComponentsAgnosticConditions.value;
export const agnosticComponentsCannotAgnosticStrategies =
  rationales.agnosticComponentsAgnosticStrategies.value;

export const agnosticComponentsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_COMPONENTS,
      USE_SERVER_LOGICS,
      agnosticComponentsCannotServerLogics,
    ),
    [USE_CLIENT_LOGICS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_COMPONENTS,
      USE_CLIENT_LOGICS,
      agnosticComponentsCannotClientLogics,
    ),
    [USE_SERVER_COMPONENTS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_COMPONENTS,
      USE_SERVER_COMPONENTS,
      agnosticComponentsCannotServerComponents,
    ),
    [USE_AGNOSTIC_CONDITIONS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_COMPONENTS,
      USE_AGNOSTIC_CONDITIONS,
      agnosticComponentsCannotAgnosticConditions,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_AGNOSTIC_COMPONENTS,
      USE_AGNOSTIC_STRATEGIES,
      agnosticComponentsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const agnosticComponentsImports_rationales = /** @type {const} */ ({
  ...agnosticComponentsInvalidImports_invalidRationales,
  ...agnosticComponentsValidImports_validRationales,
});
