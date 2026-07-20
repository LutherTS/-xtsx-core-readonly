import { composedVariablesExclusives } from "../../comment-variables/index.js";

import {
  USE_AGNOSTIC_COMPONENTS,
  USE_AGNOSTIC_CONDITIONS,
  USE_AGNOSTIC_LOGICS,
  USE_AGNOSTIC_STRATEGIES,
  USE_CLIENT_COMPONENTS,
  USE_CLIENT_CONTEXTS,
  USE_CLIENT_LOGICS,
  USE_SERVER_COMPONENTS,
  USE_SERVER_FUNCTIONS,
  USE_SERVER_LOGICS,
} from "../../library/constants/commented-directives.js";

import { commentedDirectives_tsExtensionsMessages } from "../../eslint/constants/commented-directives.js";

/* primary export names */

export const IMPORT_RULES_RULE =
  composedVariablesExclusives.variables.importRulesRule.value;

export const TS_EXTENSION_FAILED =
  composedVariablesExclusives.arguments.tsExtensionFailed.value;

/* invalidTsExtensionFailedPaths_dataIdValues */

export const invalidTsExtensionFailedPaths_dataIdValues = {
  // use-agnostic-components
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-components/cts.cts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_COMPONENTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-components/mts.mts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_COMPONENTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-components/ts.ts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_COMPONENTS],
  // use-agnostic-conditions
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-conditions/cts.cts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_CONDITIONS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-conditions/mts.mts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_CONDITIONS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-conditions/ts.ts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_CONDITIONS],
  // use-agnostic-logics
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-logics/ctsx.ctsx":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_LOGICS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-logics/mtsx.mtsx":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_LOGICS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-logics/tsx.tsx":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_LOGICS],
  // use-agnostic-strategies
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-strategies/cts.cts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_STRATEGIES],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-strategies/mts.mts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_STRATEGIES],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-agnostic-strategies/ts.ts":
    commentedDirectives_tsExtensionsMessages[USE_AGNOSTIC_STRATEGIES],
  // use-client-components
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-components/cts.cts":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_COMPONENTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-components/mts.mts":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_COMPONENTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-components/ts.ts":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_COMPONENTS],
  // use-client-contexts
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-contexts/cts.cts":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_CONTEXTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-contexts/mts.mts":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_CONTEXTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-contexts/ts.ts":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_CONTEXTS],
  // use-client-logics
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-logics/ctsx.ctsx":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_LOGICS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-logics/mtsx.mtsx":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_LOGICS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-client-logics/tsx.tsx":
    commentedDirectives_tsExtensionsMessages[USE_CLIENT_LOGICS],
  // use-server-components
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-components/cts.cts":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_COMPONENTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-components/mts.mts":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_COMPONENTS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-components/ts.ts":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_COMPONENTS],
  // use-server-functions
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-functions/ctsx.ctsx":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_FUNCTIONS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-functions/mtsx.mtsx":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_FUNCTIONS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-functions/tsx.tsx":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_FUNCTIONS],
  // use-server-logics
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-logics/ctsx.ctsx":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_LOGICS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-logics/mtsx.mtsx":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_LOGICS],
  "source/tests/suites/import-rules-rule/tsExtensionFailed/invalid/use-server-logics/tsx.tsx":
    commentedDirectives_tsExtensionsMessages[USE_SERVER_LOGICS],
};
