import importRulesRule, {
  importRulesRuleName,
} from "../eslint/rules/import-rules.js";

import { importRulesRuleSuite } from "./suites/import-rules-rule/index.js";

importRulesRuleSuite(importRulesRule, importRulesRuleName);
