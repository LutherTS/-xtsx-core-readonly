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

import {
  serverLogicsValidImports_validRationales,
  serverLogicsInvalidImports_invalidRationales,
  serverLogicsImports_rationales,
} from "./server-logics.js";
import {
  clientLogicsValidImports_validRationales,
  clientLogicsInvalidImports_invalidRationales,
  clientLogicsImports_rationales,
} from "./client-logics.js";
import {
  agnosticLogicsValidImports_validRationales,
  agnosticLogicsInvalidImports_invalidRationales,
  agnosticLogicsImports_rationales,
} from "./agnostic-logics.js";
import {
  serverComponentsValidImports_validRationales,
  serverComponentsInvalidImports_invalidRationales,
  serverComponentsImports_rationales,
} from "./server-components.js";
import {
  clientComponentsValidImports_validRationales,
  clientComponentsInvalidImports_invalidRationales,
  clientComponentsImports_rationales,
} from "./client-components.js";
import {
  agnosticComponentsValidImports_validRationales,
  agnosticComponentsInvalidImports_invalidRationales,
  agnosticComponentsImports_rationales,
} from "./agnostic-components.js";
import {
  serverFunctionsValidImports_validRationales,
  serverFunctionsInvalidImports_invalidRationales,
  serverFunctionsImports_rationales,
} from "./server-functions.js";
import {
  clientContextsValidImports_validRationales,
  clientContextsInvalidImports_invalidRationales,
  clientContextsImports_rationales,
} from "./client-contexts.js";
import {
  agnosticConditionsValidImports_validRationales,
  agnosticConditionsInvalidImports_invalidRationales,
  agnosticConditionsImports_rationales,
} from "./agnostic-conditions.js";
import {
  agnosticStrategiesValidImports_validRationales,
  agnosticStrategiesInvalidImports_invalidRationales,
  agnosticStrategiesImports_rationales,
} from "./agnostic-strategies.js";

/* commentedDirectives_allowedImports */

/** @public */
export const commentedDirectives_allowedImports = /** @type {const} */ ({
  [USE_SERVER_LOGICS]: serverLogicsValidImports_validRationales,
  [USE_CLIENT_LOGICS]: clientLogicsValidImports_validRationales,
  [USE_AGNOSTIC_LOGICS]: agnosticLogicsValidImports_validRationales,
  [USE_SERVER_COMPONENTS]: serverComponentsValidImports_validRationales,
  [USE_CLIENT_COMPONENTS]: clientComponentsValidImports_validRationales,
  [USE_AGNOSTIC_COMPONENTS]: agnosticComponentsValidImports_validRationales,
  [USE_SERVER_FUNCTIONS]: serverFunctionsValidImports_validRationales,
  [USE_CLIENT_CONTEXTS]: clientContextsValidImports_validRationales,
  [USE_AGNOSTIC_CONDITIONS]: agnosticConditionsValidImports_validRationales,
  [USE_AGNOSTIC_STRATEGIES]: agnosticStrategiesValidImports_validRationales,
});

/* commentedDirectives_blockedImports */

/** @public */
export const commentedDirectives_blockedImports = /** @type {const} */ ({
  [USE_SERVER_LOGICS]: serverLogicsInvalidImports_invalidRationales,
  [USE_CLIENT_LOGICS]: clientLogicsInvalidImports_invalidRationales,
  [USE_AGNOSTIC_LOGICS]: agnosticLogicsInvalidImports_invalidRationales,
  [USE_SERVER_COMPONENTS]: serverComponentsInvalidImports_invalidRationales,
  [USE_CLIENT_COMPONENTS]: clientComponentsInvalidImports_invalidRationales,
  [USE_AGNOSTIC_COMPONENTS]: agnosticComponentsInvalidImports_invalidRationales,
  [USE_SERVER_FUNCTIONS]: serverFunctionsInvalidImports_invalidRationales,
  [USE_CLIENT_CONTEXTS]: clientContextsInvalidImports_invalidRationales,
  [USE_AGNOSTIC_CONDITIONS]: agnosticConditionsInvalidImports_invalidRationales,
  [USE_AGNOSTIC_STRATEGIES]: agnosticStrategiesInvalidImports_invalidRationales,
});

/* commentedDirectives_rationales */

/** @public */
export const commentedDirectives_rationales = /** @type {const} */ ({
  [USE_SERVER_LOGICS]: serverLogicsImports_rationales,
  [USE_CLIENT_LOGICS]: clientLogicsImports_rationales,
  [USE_AGNOSTIC_LOGICS]: agnosticLogicsImports_rationales,
  [USE_SERVER_COMPONENTS]: serverComponentsImports_rationales,
  [USE_CLIENT_COMPONENTS]: clientComponentsImports_rationales,
  [USE_AGNOSTIC_COMPONENTS]: agnosticComponentsImports_rationales,
  [USE_SERVER_FUNCTIONS]: serverFunctionsImports_rationales,
  [USE_CLIENT_CONTEXTS]: clientContextsImports_rationales,
  [USE_AGNOSTIC_CONDITIONS]: agnosticConditionsImports_rationales,
  [USE_AGNOSTIC_STRATEGIES]: agnosticStrategiesImports_rationales,
});
