import importRulesRule, {
  importRulesRuleName,
} from "../eslint/rules/import-rules.js";

import { tsExtensionFailedSuite } from "./suites/import-rules-rule/tsExtensionFailed/index.js";

tsExtensionFailedSuite(importRulesRule, importRulesRuleName);
