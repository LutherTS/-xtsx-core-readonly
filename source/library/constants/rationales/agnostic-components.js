// import { composedVariablesExclusives } from "../../../comment-variables/index.js";

// import { makeSpecificViolationMessage } from "../../utilities/index.js";

// import {
//   USE_SERVER_LOGICS,
//   USE_CLIENT_LOGICS,
//   USE_AGNOSTIC_LOGICS,
//   USE_SERVER_COMPONENTS,
//   USE_CLIENT_COMPONENTS,
//   USE_AGNOSTIC_COMPONENTS,
//   USE_SERVER_FUNCTIONS,
//   USE_CLIENT_CONTEXTS,
//   USE_AGNOSTIC_CONDITIONS,
//   USE_AGNOSTIC_STRATEGIES,
// } from "../index.js";

/* valid */

export const agnosticComponentsValidImports_validRationales = Object.freeze({});

/* invalid */

export const agnosticComponentsInvalidImports_invalidRationales = Object.freeze(
  {},
);

/* merged */

export const agnosticComponentsImports_rationales = Object.freeze({
  ...agnosticComponentsInvalidImports_invalidRationales,
  ...agnosticComponentsValidImports_validRationales,
});
