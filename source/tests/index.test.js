import importRulesRule, {
  importRulesRuleName,
} from "../eslint/rules/import-rules.js";

import { tsExtensionFailedSuite } from "./suites/import-rules-rule/tsExtensionFailed/index.js";
import { reactDirectiveFailedSuite } from "./suites/import-rules-rule/reactDirectiveFailed/index.js";

tsExtensionFailedSuite(importRulesRule, importRulesRuleName);
reactDirectiveFailedSuite(importRulesRule, importRulesRuleName);
