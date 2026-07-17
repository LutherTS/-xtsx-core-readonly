import { composedVariablesExclusives } from "../../comment-variables/index.js";

import {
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
} from "../../library/constants/commented-directives.js";

/* commentedDirectives_tsExtensionsMessages */

/** @public */
export const commentedDirectives_tsExtensionsMessages = Object.freeze({
  [USE_SERVER_LOGICS]:
    composedVariablesExclusives.tsExtensionServerLogics.value,
  [USE_CLIENT_LOGICS]:
    composedVariablesExclusives.tsExtensionClientLogics.value,
  [USE_AGNOSTIC_LOGICS]:
    composedVariablesExclusives.tsExtensionAgnosticLogics.value,
  [USE_SERVER_COMPONENTS]:
    composedVariablesExclusives.tsExtensionServerComponents.value,
  [USE_CLIENT_COMPONENTS]:
    composedVariablesExclusives.tsExtensionClientComponents.value,
  [USE_AGNOSTIC_COMPONENTS]:
    composedVariablesExclusives.tsExtensionAgnosticComponents.value,
  [USE_SERVER_FUNCTIONS]:
    composedVariablesExclusives.tsExtensionServerFunctions.value,
  [USE_CLIENT_CONTEXTS]:
    composedVariablesExclusives.tsExtensionClientContexts.value,
  [USE_AGNOSTIC_CONDITIONS]:
    composedVariablesExclusives.tsExtensionAgnosticConditions.value,
  [USE_AGNOSTIC_STRATEGIES]:
    composedVariablesExclusives.tsExtensionAgnosticStrategies.value,
});

/* commentedDirectives_reactDirectivesMessages */

/** @public */
export const commentedDirectives_reactDirectivesMessages = Object.freeze({
  [USE_SERVER_LOGICS]:
    composedVariablesExclusives.reactDirectiveServerLogics.value,
  [USE_CLIENT_LOGICS]:
    composedVariablesExclusives.reactDirectiveClientLogics.value,
  [USE_AGNOSTIC_LOGICS]:
    composedVariablesExclusives.reactDirectiveAgnosticLogics.value,
  [USE_SERVER_COMPONENTS]:
    composedVariablesExclusives.reactDirectiveServerComponents.value,
  [USE_CLIENT_COMPONENTS]:
    composedVariablesExclusives.reactDirectiveClientComponents.value,
  [USE_AGNOSTIC_COMPONENTS]:
    composedVariablesExclusives.reactDirectiveAgnosticComponents.value,
  [USE_SERVER_FUNCTIONS]:
    composedVariablesExclusives.reactDirectiveServerFunctions.value,
  [USE_CLIENT_CONTEXTS]:
    composedVariablesExclusives.reactDirectiveClientContexts.value,
  [USE_AGNOSTIC_CONDITIONS]:
    composedVariablesExclusives.reactDirectiveAgnosticConditions.value,
  [USE_AGNOSTIC_STRATEGIES]:
    composedVariablesExclusives.reactDirectiveAgnosticStrategies.value,
});

/* commentedDirectives_blockedImportsMessages */

/* commentedDirectives_dissimilarExportsMessages */

/** @public */
export const commentedDirectives_dissimilarExportsMessages =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: {
      [USE_CLIENT_LOGICS]:
        composedVariablesExclusives.dissimilarExportServerLogicsClientLogics
          .value,
      [USE_AGNOSTIC_LOGICS]:
        composedVariablesExclusives.dissimilarExportServerLogicsAgnosticLogics
          .value,
      [USE_SERVER_COMPONENTS]:
        composedVariablesExclusives.dissimilarExportServerLogicsServerComponents
          .value,
      [USE_CLIENT_COMPONENTS]:
        composedVariablesExclusives.dissimilarExportServerLogicsClientComponents
          .value,
      [USE_AGNOSTIC_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportServerLogicsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        composedVariablesExclusives.dissimilarExportServerLogicsServerFunctions
          .value,
      [USE_CLIENT_CONTEXTS]:
        composedVariablesExclusives.dissimilarExportServerLogicsClientContexts
          .value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportServerLogicsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportServerLogicsAgnosticStrategies.value,
    },
    [USE_CLIENT_LOGICS]: {
      [USE_SERVER_LOGICS]:
        composedVariablesExclusives.dissimilarExportClientLogicsServerLogics
          .value,
      [USE_AGNOSTIC_LOGICS]:
        composedVariablesExclusives.dissimilarExportClientLogicsAgnosticLogics
          .value,
      [USE_SERVER_COMPONENTS]:
        composedVariablesExclusives.dissimilarExportClientLogicsServerComponents
          .value,
      [USE_CLIENT_COMPONENTS]:
        composedVariablesExclusives.dissimilarExportClientLogicsClientComponents
          .value,
      [USE_AGNOSTIC_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportClientLogicsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        composedVariablesExclusives.dissimilarExportClientLogicsServerFunctions
          .value,
      [USE_CLIENT_CONTEXTS]:
        composedVariablesExclusives.dissimilarExportClientLogicsClientContexts
          .value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportClientLogicsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportClientLogicsAgnosticStrategies.value,
    },
    [USE_AGNOSTIC_LOGICS]: {
      [USE_SERVER_LOGICS]:
        composedVariablesExclusives.dissimilarExportAgnosticLogicsServerLogics
          .value,
      [USE_CLIENT_LOGICS]:
        composedVariablesExclusives.dissimilarExportAgnosticLogicsClientLogics
          .value,
      [USE_SERVER_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticLogicsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticLogicsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticLogicsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticLogicsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        composedVariablesExclusives.dissimilarExportAgnosticLogicsClientContexts
          .value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticLogicsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportAgnosticLogicsAgnosticStrategies.value,
    },
    [USE_SERVER_COMPONENTS]: {
      [USE_SERVER_LOGICS]:
        composedVariablesExclusives.dissimilarExportServerComponentsServerLogics
          .value,
      [USE_CLIENT_LOGICS]:
        composedVariablesExclusives.dissimilarExportServerComponentsClientLogics
          .value,
      [USE_AGNOSTIC_LOGICS]:
        composedVariablesExclusives
          .dissimilarExportServerComponentsAgnosticLogics.value,
      [USE_CLIENT_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportServerComponentsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportServerComponentsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        composedVariablesExclusives
          .dissimilarExportServerComponentsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        composedVariablesExclusives
          .dissimilarExportServerComponentsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportServerComponentsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportServerComponentsAgnosticStrategies.value,
    },
    [USE_CLIENT_COMPONENTS]: {
      [USE_SERVER_LOGICS]:
        composedVariablesExclusives.dissimilarExportClientComponentsServerLogics
          .value,
      [USE_CLIENT_LOGICS]:
        composedVariablesExclusives.dissimilarExportClientComponentsClientLogics
          .value,
      [USE_AGNOSTIC_LOGICS]:
        composedVariablesExclusives
          .dissimilarExportClientComponentsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportClientComponentsServerComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportClientComponentsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        composedVariablesExclusives
          .dissimilarExportClientComponentsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        composedVariablesExclusives
          .dissimilarExportClientComponentsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportClientComponentsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportClientComponentsAgnosticStrategies.value,
    },
    [USE_AGNOSTIC_COMPONENTS]: {
      [USE_SERVER_LOGICS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsServerLogics.value,
      [USE_CLIENT_LOGICS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsClientLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsClientComponents.value,
      [USE_SERVER_FUNCTIONS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportAgnosticComponentsAgnosticStrategies.value,
    },
    [USE_SERVER_FUNCTIONS]: {
      [USE_SERVER_LOGICS]:
        composedVariablesExclusives.dissimilarExportServerFunctionsServerLogics
          .value,
      [USE_CLIENT_LOGICS]:
        composedVariablesExclusives.dissimilarExportServerFunctionsClientLogics
          .value,
      [USE_AGNOSTIC_LOGICS]:
        composedVariablesExclusives
          .dissimilarExportServerFunctionsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportServerFunctionsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportServerFunctionsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportServerFunctionsAgnosticComponents.value,
      [USE_CLIENT_CONTEXTS]:
        composedVariablesExclusives
          .dissimilarExportServerFunctionsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportServerFunctionsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportServerFunctionsAgnosticStrategies.value,
    },
    [USE_CLIENT_CONTEXTS]: {
      [USE_SERVER_LOGICS]:
        composedVariablesExclusives.dissimilarExportClientContextsServerLogics
          .value,
      [USE_CLIENT_LOGICS]:
        composedVariablesExclusives.dissimilarExportClientContextsClientLogics
          .value,
      [USE_AGNOSTIC_LOGICS]:
        composedVariablesExclusives.dissimilarExportClientContextsAgnosticLogics
          .value,
      [USE_SERVER_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportClientContextsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportClientContextsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        composedVariablesExclusives
          .dissimilarExportClientContextsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        composedVariablesExclusives
          .dissimilarExportClientContextsServerFunctions.value,
      [USE_AGNOSTIC_CONDITIONS]:
        composedVariablesExclusives
          .dissimilarExportClientContextsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        composedVariablesExclusives
          .dissimilarExportClientContextsAgnosticStrategies.value,
    },
  });
