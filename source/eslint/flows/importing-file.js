import { successFalse, successTrue } from "@lutherts/error-handling";

import { getTsconfig } from "get-tsconfig";

import {
  getTsExtensionFromFilename,
  makeResolver,
} from "../utilities/index.js";
import { getCommentedDirectiveIntelReadonly } from "../utilities/get-cd-intel-readonly.js";

/**
 * @typedef {import("../../types/index.js").SourceCode} SourceCode
 * @typedef {import("../../types/index.ts").ImportRulesReport} ImportRulesReport
 * @typedef {import("../../types/index.ts").SourceLocation} SourceLocation
 */

/* importingFileFlow */

export const importingFileFlow = (
  /** @type {string} */ filename,
  /** @type {SourceCode} */ sourceCode,
  /** @type {ImportRulesReport} */ report,
  /** @type {SourceLocation} */ loc,
) => {
  // Ensures to work only on TypeScript files.
  // Technically this can be configured in the ESLint config itself, but the rule need to verify it independently.
  const getTsExtensionFromFilenameResults =
    getTsExtensionFromFilename(filename);
  if (!getTsExtensionFromFilenameResults.success)
    return getTsExtensionFromFilenameResults;

  const { tsExtension } = getTsExtensionFromFilenameResults;

  // Also makes sure there's an actual governing tsconfig.json, all while retrieving `tsconfigResults`.
  const tsconfigResults = getTsconfig(filename);
  if (!tsconfigResults) return successFalse;

  // Gets the validated importing file's commented directive.
  // (None of this will be needed in DFA. DFA will simply look up the normalized version of `filename` on `directives.json` to find the validated commented directive.)
  const getCommentedDirectiveIntelReadonlyResults =
    getCommentedDirectiveIntelReadonly(sourceCode, tsExtension, report, loc);
  if (!getCommentedDirectiveIntelReadonlyResults.success)
    return getCommentedDirectiveIntelReadonlyResults;

  const { commentedDirective: importingFileCommentedDirective } =
    getCommentedDirectiveIntelReadonlyResults;
  console.debug(
    "importingFileCommentedDirective is:",
    importingFileCommentedDirective,
  );

  console.debug("Importing file commented directive validated.");

  // Makes the resolver to resolve import paths.
  const resolver = makeResolver(tsconfigResults);

  return /** @type {const} */ ({
    importingFileCommentedDirective,
    resolver,
    ...successTrue,
  });
};
