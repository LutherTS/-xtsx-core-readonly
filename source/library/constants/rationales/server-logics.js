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

export const serverLogicsCanServerLogics =
  composedVariablesExclusives.serverLogicsServerLogics.value;
export const serverLogicsCanAgnosticLogics =
  composedVariablesExclusives.serverLogicsAgnosticLogics.value;
export const serverLogicsCanServerComponents =
  composedVariablesExclusives.serverLogicsServerComponents.value;
export const serverLogicsCanAgnosticComponents =
  composedVariablesExclusives.serverLogicsAgnosticComponents.value;
export const serverLogicsCanServerFunctions =
  composedVariablesExclusives.serverLogicsServerFunctions.value;
export const serverLogicsCanAgnosticConditions =
  composedVariablesExclusives.serverLogicsAgnosticConditions.value;

export const serverLogicsValidImports_validRationales = /** @type {const} */ ({
  [USE_SERVER_LOGICS]: serverLogicsCanServerLogics,
  [USE_AGNOSTIC_LOGICS]: serverLogicsCanAgnosticLogics,
  [USE_SERVER_COMPONENTS]: serverLogicsCanServerComponents,
  [USE_AGNOSTIC_COMPONENTS]: serverLogicsCanAgnosticComponents,
  [USE_SERVER_FUNCTIONS]: serverLogicsCanServerFunctions,
  [USE_AGNOSTIC_CONDITIONS]: serverLogicsCanAgnosticConditions,
});

/* invalid */

export const serverLogicsCannotClientLogics =
  composedVariablesExclusives.serverLogicsClientLogics.value;
export const serverLogicsCannotClientComponents =
  composedVariablesExclusives.serverLogicsClientComponents.value;
export const serverLogicsCannotClientContexts =
  composedVariablesExclusives.serverLogicsClientContexts.value;
export const serverLogicsCannotAgnosticStrategies =
  composedVariablesExclusives.serverLogicsAgnosticStrategies.value;

export const serverLogicsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_CLIENT_LOGICS]: makeSpecificViolationMessage(
      USE_SERVER_LOGICS,
      USE_CLIENT_LOGICS,
      serverLogicsCannotClientLogics,
    ),
    [USE_CLIENT_COMPONENTS]: makeSpecificViolationMessage(
      USE_SERVER_LOGICS,
      USE_CLIENT_COMPONENTS,
      serverLogicsCannotClientComponents,
    ),
    [USE_CLIENT_CONTEXTS]: makeSpecificViolationMessage(
      USE_SERVER_LOGICS,
      USE_CLIENT_CONTEXTS,
      serverLogicsCannotClientContexts,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_SERVER_LOGICS,
      USE_AGNOSTIC_STRATEGIES,
      serverLogicsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const serverLogicsImports_rationales = /** @type {const} */ ({
  ...serverLogicsInvalidImports_invalidRationales,
  ...serverLogicsValidImports_validRationales,
});
