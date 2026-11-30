import { describe, it } from "node:test";

import {
  typeScriptAndJSXCompatible as languageOptions,
  noInlineConfig as linterOptions,
} from "@lutherts/get-sourcecode";

import { RuleTester } from "eslint";

import { importRulesName } from "../../../../eslint/constants/names/rules/index.js";
import { reactDirectiveFailedMessageId } from "../../../../eslint/constants/ids/messages/index.js";
import { reactDirectiveFailedDataId } from "../../../../eslint/constants/ids/data/index.js";

import { invalidReactDirectiveFailedPaths_dataIdValues } from "../../../constants/index.js";

import {
  readFilesRecursivelyValid,
  readFilesRecursivelyInvalid,
} from "../../../utilities/index.js";

/**
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleType} ImportRulesRule
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleNameType} ImportRulesRuleName
 */

/* reactDirectiveFailedSuite */

const ruleTester = new RuleTester({ languageOptions, linterOptions });

const folderPathValid =
  "./source/tests/suites/import-rules-rule/reactDirectiveFailed/valid";
const folderPathInvalid =
  "./source/tests/suites/import-rules-rule/reactDirectiveFailed/invalid";

export const reactDirectiveFailedSuite = (
  /** @type {ImportRulesRule} */ importRulesRule,
  /** @type {ImportRulesRuleName} */ importRulesRuleName,
) => {
  describe(`${importRulesName} - reactDirectiveFailed`, () => {
    it("should pass its `RuleTester` run", () => {
      ruleTester.run(importRulesRuleName, importRulesRule, {
        // valid test cases
        valid: readFilesRecursivelyValid(folderPathValid),
        // invalid test cases
        invalid: readFilesRecursivelyInvalid(
          folderPathInvalid,
          reactDirectiveFailedMessageId,
          reactDirectiveFailedDataId,
          invalidReactDirectiveFailedPaths_dataIdValues,
        ),
      });
    });
  });
};
