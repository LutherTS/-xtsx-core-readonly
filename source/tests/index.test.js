import {
  importRulesRule,
  importRulesRuleName,
  // } from "../eslint/rules/import-rules.js"; // dev
} from "../../tsdown/library/index.mjs"; // prod

import { tsExtensionFailedSuite } from "./suites/import-rules-rule/tsExtensionFailed/index.js";
import { reactDirectiveFailedSuite } from "./suites/import-rules-rule/reactDirectiveFailed/index.js";
import { blockedImportSuite } from "./suites/import-rules-rule/blockedImport/index.js";
import { dissimilarExportSuite } from "./suites/import-rules-rule/dissimilarExport/index.js";

tsExtensionFailedSuite(importRulesRule, importRulesRuleName);
reactDirectiveFailedSuite(importRulesRule, importRulesRuleName);
blockedImportSuite(importRulesRule, importRulesRuleName);
dissimilarExportSuite(importRulesRule, importRulesRuleName);
