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

export const agnosticConditionsCanServerLogics =
  composedVariablesExclusives.agnosticConditionsServerLogics.value;
export const agnosticConditionsCanClientLogics =
  composedVariablesExclusives.agnosticConditionsClientLogics.value;
export const agnosticConditionsCanAgnosticLogics =
  composedVariablesExclusives.agnosticConditionsAgnosticLogics.value;
export const agnosticConditionsCanServerComponents =
  composedVariablesExclusives.agnosticConditionsServerComponents.value;
export const agnosticConditionsCanClientComponents =
  composedVariablesExclusives.agnosticConditionsClientComponents.value;
export const agnosticConditionsCanAgnosticComponents =
  composedVariablesExclusives.agnosticConditionsAgnosticComponents.value;
export const agnosticConditionsCanClientContexts =
  composedVariablesExclusives.agnosticConditionsClientContexts.value;

export const agnosticConditionsValidImports_validRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: agnosticConditionsCanServerLogics,
    [USE_CLIENT_LOGICS]: agnosticConditionsCanClientLogics,
    [USE_AGNOSTIC_LOGICS]: agnosticConditionsCanAgnosticLogics,
    [USE_SERVER_COMPONENTS]: agnosticConditionsCanServerComponents,
    [USE_CLIENT_COMPONENTS]: agnosticConditionsCanClientComponents,
    [USE_AGNOSTIC_COMPONENTS]: agnosticConditionsCanAgnosticComponents,
    [USE_CLIENT_CONTEXTS]: agnosticConditionsCanClientContexts,
  });

/* invalid */

export const agnosticConditionsCannotServerFunctions =
  composedVariablesExclusives.agnosticConditionsServerFunctions.value;
export const agnosticConditionsCannotAgnosticConditions =
  composedVariablesExclusives.agnosticConditionsAgnosticConditions.value;
export const agnosticConditionsCannotAgnosticStrategies =
  composedVariablesExclusives.agnosticConditionsAgnosticStrategies.value;

export const agnosticConditionsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_SERVER_FUNCTIONS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_CONDITIONS,
      USE_SERVER_FUNCTIONS,
      agnosticConditionsCannotServerFunctions,
    ),
    [USE_AGNOSTIC_CONDITIONS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_CONDITIONS,
      USE_AGNOSTIC_CONDITIONS,
      agnosticConditionsCannotAgnosticConditions,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_AGNOSTIC_CONDITIONS,
      USE_AGNOSTIC_STRATEGIES,
      agnosticConditionsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const agnosticConditionsImports_rationales = /** @type {const} */ ({
  ...agnosticConditionsInvalidImports_invalidRationales,
  ...agnosticConditionsValidImports_validRationales,
});
