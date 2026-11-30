import { describe, it } from "node:test";

import {
  typeScriptAndJSXCompatible as languageOptions,
  noInlineConfig as linterOptions,
} from "@lutherts/get-sourcecode";

import { RuleTester } from "eslint";

import { importRulesName } from "../../../../eslint/constants/names/rules/index.js";
import { tsExtensionFailedMessageId } from "../../../../eslint/constants/ids/messages/index.js";
import { tsExtensionFailedDataId } from "../../../../eslint/constants/ids/data/index.js";

import { invalidTsExtensionFailedPaths_dataIdValues } from "../../../constants/index.js";

import {
  readFilesRecursivelyValid,
  readFilesRecursivelyInvalid,
} from "../../../utilities/index.js";

/**
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleType} ImportRulesRule
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleNameType} ImportRulesRuleName
 */

/* tsExtensionFailedSuite */

const ruleTester = new RuleTester({ languageOptions, linterOptions });

const folderPathValid =
  "./source/tests/suites/import-rules-rule/tsExtensionFailed/valid";
const folderPathInvalid =
  "./source/tests/suites/import-rules-rule/tsExtensionFailed/invalid";

export const tsExtensionFailedSuite = (
  /** @type {ImportRulesRule} */ importRulesRule,
  /** @type {ImportRulesRuleName} */ importRulesRuleName,
) => {
  describe(`${importRulesName} - tsExtensionFailed`, () => {
    it("should pass its `RuleTester` run", () => {
      ruleTester.run(importRulesRuleName, importRulesRule, {
        // valid test cases
        valid: readFilesRecursivelyValid(folderPathValid),
        // invalid test cases
        invalid: readFilesRecursivelyInvalid(
          folderPathInvalid,
          tsExtensionFailedMessageId,
          tsExtensionFailedDataId,
          invalidTsExtensionFailedPaths_dataIdValues,
        ),
      });
    });
  });
};
