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

export const clientLogicsCanClientLogics =
  rationales.clientLogicsClientLogics.value;
export const clientLogicsCanAgnosticLogics =
  rationales.clientLogicsAgnosticLogics.value;
export const clientLogicsCanClientComponents =
  rationales.clientLogicsClientComponents.value;
export const clientLogicsCanAgnosticComponents =
  rationales.clientLogicsAgnosticComponents.value;
export const clientLogicsCanServerFunctions =
  rationales.clientLogicsServerFunctions.value;
export const clientLogicsCanClientContexts =
  rationales.clientLogicsClientContexts.value;
export const clientLogicsCanAgnosticConditions =
  rationales.clientLogicsAgnosticConditions.value;

export const clientLogicsValidImports_validRationales = /** @type {const} */ ({
  [USE_CLIENT_LOGICS]: clientLogicsCanClientLogics,
  [USE_AGNOSTIC_LOGICS]: clientLogicsCanAgnosticLogics,
  [USE_CLIENT_COMPONENTS]: clientLogicsCanClientComponents,
  [USE_AGNOSTIC_COMPONENTS]: clientLogicsCanAgnosticComponents,
  [USE_SERVER_FUNCTIONS]: clientLogicsCanServerFunctions,
  [USE_CLIENT_CONTEXTS]: clientLogicsCanClientContexts,
  [USE_AGNOSTIC_CONDITIONS]: clientLogicsCanAgnosticConditions,
});

/* invalid */

export const clientLogicsCannotServerLogics =
  rationales.clientLogicsServerLogics.value;
export const clientLogicsCannotServerComponents =
  rationales.clientLogicsServerComponents.value;
export const clientLogicsCannotAgnosticStrategies =
  rationales.clientLogicsAgnosticStrategies.value;

export const clientLogicsInvalidImports_invalidRationales =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: makeSpecificViolationMessage(
      USE_CLIENT_LOGICS,
      USE_SERVER_LOGICS,
      clientLogicsCannotServerLogics,
    ),
    [USE_SERVER_COMPONENTS]: makeSpecificViolationMessage(
      USE_CLIENT_LOGICS,
      USE_SERVER_COMPONENTS,
      clientLogicsCannotServerComponents,
    ),
    [USE_AGNOSTIC_STRATEGIES]: makeSpecificViolationMessage(
      USE_CLIENT_LOGICS,
      USE_AGNOSTIC_STRATEGIES,
      clientLogicsCannotAgnosticStrategies,
    ),
  });

/* merged */

export const clientLogicsImports_rationales = /** @type {const} */ ({
  ...clientLogicsInvalidImports_invalidRationales,
  ...clientLogicsValidImports_validRationales,
});
