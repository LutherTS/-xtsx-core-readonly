import { describe, it } from "node:test";

import { typeScriptAndJSXCompatible as languageOptions } from "get-sourcecode";

import { RuleTester } from "eslint";

import {
  IMPORT_RULES_RULE,
  REACT_DIRECTIVE_FAILED,
} from "../../../constants/index.js";

import {
  readFilesRecursivelyValid,
  readFilesRecursivelyInvalidReactDirectiveFailed,
} from "../../../utilities/index.js";

/**
 * @typedef {import("../../../../types/index.js").ImportRulesRule} ImportRulesRule
 * @typedef {import("../../../../types/index.js").ImportRulesRuleName} ImportRulesRuleName
 */

/* reactDirectiveFailedSuite */

const ruleTester = new RuleTester({ languageOptions });

const folderPathValid =
  "./source/tests/suites/import-rules-rule/reactDirectiveFailed/valid";
const folderPathInvalid =
  "./source/tests/suites/import-rules-rule/reactDirectiveFailed/invalid";

export const reactDirectiveFailedSuite = (
  /** @type {ImportRulesRule} */ importRulesRule,
  /** @type {ImportRulesRuleName} */ importRulesRuleName,
) => {
  describe(`${IMPORT_RULES_RULE} - ${REACT_DIRECTIVE_FAILED}`, () => {
    it("should pass its `RuleTester` run", () => {
      const readFilesRecursivelyValidResults =
        readFilesRecursivelyValid(folderPathValid);
      const readFilesRecursivelyInvalidReactDirectiveFailedResults =
        readFilesRecursivelyInvalidReactDirectiveFailed(folderPathInvalid);

      ruleTester.run(importRulesRuleName, importRulesRule, {
        // valid test cases
        valid: readFilesRecursivelyValidResults,
        // invalid test cases
        // invalid: [],
        invalid: readFilesRecursivelyInvalidReactDirectiveFailedResults,
      });
    });
  });
};
