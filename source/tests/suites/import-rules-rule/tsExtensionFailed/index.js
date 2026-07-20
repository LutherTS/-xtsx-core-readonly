import { describe, it } from "node:test";

import { typeScriptAndJSXCompatible as languageOptions } from "get-sourcecode";

import { RuleTester } from "eslint";

import {
  IMPORT_RULES_RULE,
  TS_EXTENSION_FAILED,
} from "../../../constants/index.js";

import {
  readFilesRecursivelyValid,
  readFilesRecursivelyInvalidTsExtensionFailed,
} from "../../../utilities/index.js";

/**
 * @typedef {import("../../../../types/index.js").ImportRulesRule} ImportRulesRule
 * @typedef {import("../../../../types/index.js").ImportRulesRuleName} ImportRulesRuleName
 */

/* tsExtensionFailedSuite */

const ruleTester = new RuleTester({ languageOptions });

const folderPathValid =
  "./source/tests/suites/import-rules-rule/tsExtensionFailed/valid";
const folderPathInvalid =
  "./source/tests/suites/import-rules-rule/tsExtensionFailed/invalid";

export const tsExtensionFailedSuite = (
  /** @type {ImportRulesRule} */ importRulesRule,
  /** @type {ImportRulesRuleName} */ importRulesRuleName,
) => {
  describe(`${IMPORT_RULES_RULE} - ${TS_EXTENSION_FAILED}`, () => {
    it("should pass its `RuleTester` run", () => {
      const readFilesRecursivelyValidResults =
        readFilesRecursivelyValid(folderPathValid);
      const readFilesRecursivelyInvalidTsExtensionFailedResults =
        readFilesRecursivelyInvalidTsExtensionFailed(folderPathInvalid);

      ruleTester.run(importRulesRuleName, importRulesRule, {
        // valid test cases
        valid: readFilesRecursivelyValidResults,
        // invalid test cases
        invalid: readFilesRecursivelyInvalidTsExtensionFailedResults,
      });
    });
  });
};
