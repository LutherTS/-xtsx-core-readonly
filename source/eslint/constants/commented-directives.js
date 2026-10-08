import {
  tsExtensionsMessages,
  reactDirectivesMessages,
  dissimilarExportMessages,
} from "../../comment-variables/groups.js";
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
} from "../../comment-variables/items.js";

/* commentedDirectives_tsExtensionsMessages */

/** @public */
export const commentedDirectives_tsExtensionsMessages = /** @type {const} */ ({
  [USE_SERVER_LOGICS]: tsExtensionsMessages.useServerLogics.value,
  [USE_CLIENT_LOGICS]: tsExtensionsMessages.useClientLogics.value,
  [USE_AGNOSTIC_LOGICS]: tsExtensionsMessages.useAgnosticLogics.value,
  [USE_SERVER_COMPONENTS]: tsExtensionsMessages.useServerComponents.value,
  [USE_CLIENT_COMPONENTS]: tsExtensionsMessages.useClientComponents.value,
  [USE_AGNOSTIC_COMPONENTS]: tsExtensionsMessages.useAgnosticComponents.value,
  [USE_SERVER_FUNCTIONS]: tsExtensionsMessages.useServerFunctions.value,
  [USE_CLIENT_CONTEXTS]: tsExtensionsMessages.useClientContexts.value,
  [USE_AGNOSTIC_CONDITIONS]: tsExtensionsMessages.useAgnosticConditions.value,
  [USE_AGNOSTIC_STRATEGIES]: tsExtensionsMessages.useAgnosticStrategies.value,
});

/* commentedDirectives_reactDirectivesMessages */

/** @public */
export const commentedDirectives_reactDirectivesMessages =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: reactDirectivesMessages.useServerLogics.value,
    [USE_CLIENT_LOGICS]: reactDirectivesMessages.useClientLogics.value,
    [USE_AGNOSTIC_LOGICS]: reactDirectivesMessages.useAgnosticLogics.value,
    [USE_SERVER_COMPONENTS]: reactDirectivesMessages.useServerComponents.value,
    [USE_CLIENT_COMPONENTS]: reactDirectivesMessages.useClientComponents.value,
    [USE_AGNOSTIC_COMPONENTS]:
      reactDirectivesMessages.useAgnosticComponents.value,
    [USE_SERVER_FUNCTIONS]: reactDirectivesMessages.useServerFunctions.value,
    [USE_CLIENT_CONTEXTS]: reactDirectivesMessages.useClientContexts.value,
    [USE_AGNOSTIC_CONDITIONS]:
      reactDirectivesMessages.useAgnosticConditions.value,
    [USE_AGNOSTIC_STRATEGIES]:
      reactDirectivesMessages.useAgnosticStrategies.value,
  });

/* commentedDirectives_dissimilarExportsMessages */

/** @public */
export const commentedDirectives_dissimilarExportsMessages =
  /** @type {const} */ ({
    [USE_SERVER_LOGICS]: {
      [USE_CLIENT_LOGICS]:
        dissimilarExportMessages.serverLogicsClientLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        dissimilarExportMessages.serverLogicsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        dissimilarExportMessages.serverLogicsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        dissimilarExportMessages.serverLogicsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        dissimilarExportMessages.serverLogicsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        dissimilarExportMessages.serverLogicsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        dissimilarExportMessages.serverLogicsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.serverLogicsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.serverLogicsAgnosticStrategies.value,
    },
    [USE_CLIENT_LOGICS]: {
      [USE_SERVER_LOGICS]:
        dissimilarExportMessages.clientLogicsServerLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        dissimilarExportMessages.clientLogicsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        dissimilarExportMessages.clientLogicsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        dissimilarExportMessages.clientLogicsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        dissimilarExportMessages.clientLogicsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        dissimilarExportMessages.clientLogicsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        dissimilarExportMessages.clientLogicsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.clientLogicsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.clientLogicsAgnosticStrategies.value,
    },
    [USE_AGNOSTIC_LOGICS]: {
      [USE_SERVER_LOGICS]:
        dissimilarExportMessages.agnosticLogicsServerLogics.value,
      [USE_CLIENT_LOGICS]:
        dissimilarExportMessages.agnosticLogicsClientLogics.value,
      [USE_SERVER_COMPONENTS]:
        dissimilarExportMessages.agnosticLogicsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        dissimilarExportMessages.agnosticLogicsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        dissimilarExportMessages.agnosticLogicsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        dissimilarExportMessages.agnosticLogicsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        dissimilarExportMessages.agnosticLogicsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.agnosticLogicsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.agnosticLogicsAgnosticStrategies.value,
    },
    [USE_SERVER_COMPONENTS]: {
      [USE_SERVER_LOGICS]:
        dissimilarExportMessages.serverComponentsServerLogics.value,
      [USE_CLIENT_LOGICS]:
        dissimilarExportMessages.serverComponentsClientLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        dissimilarExportMessages.serverComponentsAgnosticLogics.value,
      [USE_CLIENT_COMPONENTS]:
        dissimilarExportMessages.serverComponentsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        dissimilarExportMessages.serverComponentsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        dissimilarExportMessages.serverComponentsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        dissimilarExportMessages.serverComponentsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.serverComponentsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.serverComponentsAgnosticStrategies.value,
    },
    [USE_CLIENT_COMPONENTS]: {
      [USE_SERVER_LOGICS]:
        dissimilarExportMessages.clientComponentsServerLogics.value,
      [USE_CLIENT_LOGICS]:
        dissimilarExportMessages.clientComponentsClientLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        dissimilarExportMessages.clientComponentsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        dissimilarExportMessages.clientComponentsServerComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        dissimilarExportMessages.clientComponentsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        dissimilarExportMessages.clientComponentsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        dissimilarExportMessages.clientComponentsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.clientComponentsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.clientComponentsAgnosticStrategies.value,
    },
    [USE_AGNOSTIC_COMPONENTS]: {
      [USE_SERVER_LOGICS]:
        dissimilarExportMessages.agnosticComponentsServerLogics.value,
      [USE_CLIENT_LOGICS]:
        dissimilarExportMessages.agnosticComponentsClientLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        dissimilarExportMessages.agnosticComponentsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        dissimilarExportMessages.agnosticComponentsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        dissimilarExportMessages.agnosticComponentsClientComponents.value,
      [USE_SERVER_FUNCTIONS]:
        dissimilarExportMessages.agnosticComponentsServerFunctions.value,
      [USE_CLIENT_CONTEXTS]:
        dissimilarExportMessages.agnosticComponentsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.agnosticComponentsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.agnosticComponentsAgnosticStrategies.value,
    },
    [USE_SERVER_FUNCTIONS]: {
      [USE_SERVER_LOGICS]:
        dissimilarExportMessages.serverFunctionsServerLogics.value,
      [USE_CLIENT_LOGICS]:
        dissimilarExportMessages.serverFunctionsClientLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        dissimilarExportMessages.serverFunctionsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        dissimilarExportMessages.serverFunctionsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        dissimilarExportMessages.serverFunctionsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        dissimilarExportMessages.serverFunctionsAgnosticComponents.value,
      [USE_CLIENT_CONTEXTS]:
        dissimilarExportMessages.serverFunctionsClientContexts.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.serverFunctionsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.serverFunctionsAgnosticStrategies.value,
    },
    [USE_CLIENT_CONTEXTS]: {
      [USE_SERVER_LOGICS]:
        dissimilarExportMessages.clientContextsServerLogics.value,
      [USE_CLIENT_LOGICS]:
        dissimilarExportMessages.clientContextsClientLogics.value,
      [USE_AGNOSTIC_LOGICS]:
        dissimilarExportMessages.clientContextsAgnosticLogics.value,
      [USE_SERVER_COMPONENTS]:
        dissimilarExportMessages.clientContextsServerComponents.value,
      [USE_CLIENT_COMPONENTS]:
        dissimilarExportMessages.clientContextsClientComponents.value,
      [USE_AGNOSTIC_COMPONENTS]:
        dissimilarExportMessages.clientContextsAgnosticComponents.value,
      [USE_SERVER_FUNCTIONS]:
        dissimilarExportMessages.clientContextsServerFunctions.value,
      [USE_AGNOSTIC_CONDITIONS]:
        dissimilarExportMessages.clientContextsAgnosticConditions.value,
      [USE_AGNOSTIC_STRATEGIES]:
        dissimilarExportMessages.clientContextsAgnosticStrategies.value,
    },
  });
