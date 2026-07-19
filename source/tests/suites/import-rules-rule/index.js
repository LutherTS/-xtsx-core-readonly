import { describe, it } from "node:test";

import { RuleTester } from "eslint";

import { IMPORT_RULES_RULE } from "../../constants/index.js";

/**
 * @typedef {import("../../../types/index.js").ImportRulesRule} ImportRulesRule
 * @typedef {import("../../../types/index.js").ImportRulesRuleName} ImportRulesRuleName
 */

/* importRulesRuleSuite */

const ruleTester = new RuleTester();

export const importRulesRuleSuite = (
  /** @type {ImportRulesRule} */ importRulesRule,
  /** @type {ImportRulesRuleName} */ importRulesRuleName,
) => {
  describe(`${IMPORT_RULES_RULE}`, () => {
    it("should pass its `RuleTester` run", () => {
      ruleTester.run(importRulesRuleName, importRulesRule, {
        // valid test cases
        valid: [],
        // invalid test cases
        invalid: [],
      });
    });
  });
};
