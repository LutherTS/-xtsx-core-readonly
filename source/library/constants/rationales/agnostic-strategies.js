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

export const agnosticStrategiesCanServerLogics =
  composedVariablesExclusives.agnosticStrategiesServerLogics.value;
export const agnosticStrategiesCanClientLogics =
  composedVariablesExclusives.agnosticStrategiesClientLogics.value;
export const agnosticStrategiesCanAgnosticLogics =
  composedVariablesExclusives.agnosticStrategiesAgnosticLogics.value;
export const agnosticStrategiesCanServerComponents =
  composedVariablesExclusives.agnosticStrategiesServerComponents.value;
export const agnosticStrategiesCanClientComponents =
  composedVariablesExclusives.agnosticStrategiesClientComponents.value;
export const agnosticStrategiesCanAgnosticComponents =
  composedVariablesExclusives.agnosticStrategiesAgnosticComponents.value;
export const agnosticStrategiesCanServerFunctions =
  composedVariablesExclusives.agnosticStrategiesServerFunctions.value;
export const agnosticStrategiesCanClientContexts =
  composedVariablesExclusives.agnosticStrategiesClientContexts.value;

export const agnosticStrategiesValidImports_validRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: agnosticStrategiesCanServerLogics,
    [USE_CLIENT_LOGICS]: agnosticStrategiesCanClientLogics,
    [USE_AGNOSTIC_LOGICS]: agnosticStrategiesCanAgnosticLogics,
    [USE_SERVER_COMPONENTS]: agnosticStrategiesCanServerComponents,
    [USE_CLIENT_COMPONENTS]: agnosticStrategiesCanClientComponents,
    [USE_AGNOSTIC_COMPONENTS]: agnosticStrategiesCanAgnosticComponents,
    [USE_SERVER_FUNCTIONS]: agnosticStrategiesCanServerFunctions,
    [USE_CLIENT_CONTEXTS]: agnosticStrategiesCanClientContexts,
  });

/* invalid */

export const agnosticStrategiesCannotAgnosticConditions =
  composedVariablesExclusives.agnosticStrategiesAgnosticConditions.value;
export const agnosticStrategiesCannotAgnosticStrategies =
  composedVariablesExclusives.agnosticStrategiesAgnosticStrategies.value;

export const agnosticStrategiesInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_AGNOSTIC_CONDITIONS]: makeSpecificViolationMessage(
      USE_AGNOSTIC_STRATEGIES,
      USE_AGNOSTIC_CONDITIONS,
      agnosticStrategiesCannotAgnosticConditions,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_AGNOSTIC_STRATEGIES,
      USE_AGNOSTIC_STRATEGIES,
      agnosticStrategiesCannotAgnosticStrategies,
    ),
  });

/* merged */

export const agnosticStrategiesImports_rationales = /** @type {const} */ ({
  ...agnosticStrategiesInvalidImports_invalidRationales,
  ...agnosticStrategiesValidImports_validRationales,
});
