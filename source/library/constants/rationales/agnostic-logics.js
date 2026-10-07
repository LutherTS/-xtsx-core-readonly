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

export const agnosticLogicsCanAgnosticLogics =
  composedVariablesExclusives.agnosticLogicsAgnosticLogics.value;
export const agnosticLogicsCanAgnosticComponents =
  composedVariablesExclusives.agnosticLogicsAgnosticComponents.value;

export const agnosticLogicsValidImports_validRationales =
  /** @type {const} */ ({
    [USE_AGNOSTIC_LOGICS]: agnosticLogicsCanAgnosticLogics,
    [USE_AGNOSTIC_COMPONENTS]: agnosticLogicsCanAgnosticComponents,
  });

/* invalid */

export const agnosticLogicsCannotServerLogics =
  composedVariablesExclusives.agnosticLogicsServerLogics.value;
export const agnosticLogicsCannotClientLogics =
  composedVariablesExclusives.agnosticLogicsClientLogics.value;
export const agnosticLogicsCannotServerComponents =
  composedVariablesExclusives.agnosticLogicsServerComponents.value;
export const agnosticLogicsCannotClientComponents =
  composedVariablesExclusives.agnosticLogicsClientComponents.value;
export const agnosticLogicsCannotServerFunctions =
  composedVariablesExclusives.agnosticLogicsServerFunctions.value;
export const agnosticLogicsCannotClientContexts =
  composedVariablesExclusives.agnosticLogicsClientContexts.value;
export const agnosticLogicsCannotAgnosticConditions =
  composedVariablesExclusives.agnosticLogicsAgnosticConditions.value;
export const agnosticLogicsCannotAgnosticStrategies =
  composedVariablesExclusives.agnosticLogicsAgnosticStrategies.value;

export const agnosticLogicsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_SERVER_LOGICS,
      agnosticLogicsCannotServerLogics,
    ),
    [USE_CLIENT_LOGICS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_CLIENT_LOGICS,
      agnosticLogicsCannotClientLogics,
    ),
    [USE_SERVER_COMPONENTS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_SERVER_COMPONENTS,
      agnosticLogicsCannotServerComponents,
    ),
    [USE_CLIENT_COMPONENTS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_CLIENT_COMPONENTS,
      agnosticLogicsCannotClientComponents,
    ),
    [USE_SERVER_FUNCTIONS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_SERVER_FUNCTIONS,
      agnosticLogicsCannotServerFunctions,
    ),
    [USE_CLIENT_CONTEXTS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_CLIENT_CONTEXTS,
      agnosticLogicsCannotClientContexts,
    ),
    [USE_AGNOSTIC_CONDITIONS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_AGNOSTIC_CONDITIONS,
      agnosticLogicsCannotAgnosticConditions,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_AGNOSTIC_LOGICS,
      USE_AGNOSTIC_STRATEGIES,
      agnosticLogicsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const agnosticLogicsImports_rationales = /** @type {const} */ ({
  ...agnosticLogicsInvalidImports_invalidRationales,
  ...agnosticLogicsValidImports_validRationales,
});
