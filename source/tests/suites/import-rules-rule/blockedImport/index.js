import { describe, it } from "node:test";

import {
  typeScriptAndJSXCompatible as languageOptions,
  noInlineConfig as linterOptions,
} from "@lutherts/get-sourcecode";

import { RuleTester } from "eslint";

import { importRulesName } from "../../../../eslint/constants/names/rules/index.js";
import { blockedImportMessageId } from "../../../../eslint/constants/ids/messages/index.js";
import { blockedImportDataId } from "../../../../eslint/constants/ids/data/index.js";

import { invalidBlockedImportPaths_dataIdValues } from "../../../constants/index.js";

import {
  readFilesRecursivelyValid,
  readFilesRecursivelyInvalid,
} from "../../../utilities/index.js";

/**
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleType} ImportRulesRule
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleNameType} ImportRulesRuleName
 */

/* blockedImportSuite */

const ruleTester = new RuleTester({ languageOptions, linterOptions });

const folderPathValid =
  "./source/tests/suites/import-rules-rule/blockedImport/valid";
const folderPathInvalid =
  "./source/tests/suites/import-rules-rule/blockedImport/invalid";

export const blockedImportSuite = (
  /** @type {ImportRulesRule} */ importRulesRule,
  /** @type {ImportRulesRuleName} */ importRulesRuleName,
) => {
  describe(`${importRulesName} - blockedImport`, () => {
    it("should pass its `RuleTester` run", () => {
      ruleTester.run(importRulesRuleName, importRulesRule, {
        // valid test cases
        valid: readFilesRecursivelyValid(folderPathValid),
        // invalid test cases
        invalid: readFilesRecursivelyInvalid(
          folderPathInvalid,
          blockedImportMessageId,
          blockedImportDataId,
          invalidBlockedImportPaths_dataIdValues,
        ),
      });
    });
  });
};
