import { describe, it } from "node:test";

import {
  typeScriptAndJSXCompatible as languageOptions,
  noInlineConfig as linterOptions,
} from "@lutherts/get-sourcecode";

import { RuleTester } from "eslint";

import { importRulesName } from "../../../../eslint/constants/names/rules/index.js";
import { dissimilarExportMessageId } from "../../../../eslint/constants/ids/messages/index.js";
import { dissimilarExportDataId } from "../../../../eslint/constants/ids/data/index.js";

import { invalidDissimilarExportPaths_dataIdValues } from "../../../constants/index.js";

import {
  readFilesRecursivelyValid,
  readFilesRecursivelyInvalid,
} from "../../../utilities/index.js";

/**
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleType} ImportRulesRule
 * @typedef {import("../../../../types/index.ts").ImportRulesRuleNameType} ImportRulesRuleName
 */

/* dissimilarExportSuite */

const ruleTester = new RuleTester({ languageOptions, linterOptions });

const folderPathValid =
  "./source/tests/suites/import-rules-rule/dissimilarExport/valid";
const folderPathInvalid =
  "./source/tests/suites/import-rules-rule/dissimilarExport/invalid";

export const dissimilarExportSuite = (
  /** @type {ImportRulesRule} */ importRulesRule,
  /** @type {ImportRulesRuleName} */ importRulesRuleName,
) => {
  describe(`${importRulesName} - dissimilarExport`, () => {
    it("should pass its `RuleTester` run", () => {
      ruleTester.run(importRulesRuleName, importRulesRule, {
        // valid test cases
        valid: readFilesRecursivelyValid(folderPathValid),
        // invalid test cases
        invalid: readFilesRecursivelyInvalid(
          folderPathInvalid,
          dissimilarExportMessageId,
          dissimilarExportDataId,
          invalidDissimilarExportPaths_dataIdValues,
        ),
      });
    });
  });
};
