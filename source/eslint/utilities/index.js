import path from "path";

import { successFalse, successTrue } from "@lutherts/error-handling";

import { ResolverFactory } from "oxc-resolver";

import {
  // commented directives
  USE_AGNOSTIC_CONDITIONS,
  USE_AGNOSTIC_STRATEGIES,
} from "../../comment-variables/items.js";

import {
  jsExtensionsSet,
  tsExtensions,
  tsExtensionsSet,
} from "../../library/constants/index.js";
import {
  commentedDirectivesSet,
  reactDirectivesSet,
  commentedDirectives_tsExtensionsSets,
  commentedDirectives_reactDirectives,
} from "../../library/constants/commented-directives.js";

import {
  commentedDirectives_tsExtensionsMessages,
  commentedDirectives_reactDirectivesMessages,
  commentedDirectives_dissimilarExportsMessages,
} from "../constants/commented-directives.js";
import {
  tsExtensionFailedMessageId,
  reactDirectiveFailedMessageId,
  dissimilarExportMessageId,
} from "../constants/ids/messages/index.js";
import {
  tsExtensionFailedDataId,
  reactDirectiveFailedDataId,
  dissimilarExportDataId,
} from "../constants/ids/data/index.js";

/**
 * @typedef {import("../../types/index.ts").SourceCode} SourceCode
 * @typedef {import("../../types/index.ts").TsExtension} TsExtension
 * @typedef {import("../../types/index.ts").CommentedDirective} CommentedDirective
 * @typedef {import("../../types/index.ts").ReactDirective} ReactDirective
 * @typedef {import("../../types/index.ts").ReactDirectiveWithNull} ReactDirectiveWithNull
 * @typedef {import("../../types/index.ts").TsconfigResults} TsconfigResults
 * @typedef {import("../../types/index.ts").ImportRulesReport} ImportRulesReport
 * @typedef {import("../../types/index.ts").SourceLocation} SourceLocation
 */

/* getTsExtensionFromFilename */

/** @public */
export const getTsExtensionFromFilename = (/** @type {string} */ filename) => {
  const extension = path.extname(filename);

  if (tsExtensionsSet.has(extension)) {
    return /** @type {const} */ ({
      tsExtension: /** @type {TsExtension} */ (extension),
      ...successTrue,
    });
  }

  if (jsExtensionsSet.has(extension)) {
    return successFalse;
  }

  return successFalse;
};

/* getCommentedDirectiveFromSourceCode */

const stripQuotes = (/** @type {string} */ string) => {
  // Immediately returns successFalse if the string at hand is shorter or equal to the two characters of its expected quotation marks.
  if (string.length <= 2) return successFalse;

  // With the guarantee therefore that the string cannot be an empty string and is of at least length 1.
  const stringQuotesStripped = string.slice(1, -1);
  return /** @type {const} */ ({ stringQuotesStripped, ...successTrue });
};

const stringIsSingleQuoted = (/** @type {string} */ string) => {
  const stripQuotesResults = stripQuotes(string);
  if (!stripQuotesResults.success) return successFalse;

  const { stringQuotesStripped } = stripQuotesResults;

  if (string.startsWith("'") && string.endsWith("'")) {
    return /** @type {const} */ ({
      isSingleQuoted: true,
      stringQuotesStripped,
      ...successTrue,
    });
  } else if (string.startsWith('"') && string.endsWith('"')) {
    return /** @type {const} */ ({
      isSingleQuoted: false,
      stringQuotesStripped,
      ...successTrue,
    });
  } else {
    return successFalse;
  }
};

/** @public */
export const getCommentedDirectiveFromSourceCode = (
  /** @type {SourceCode} */ sourceCode,
) => {
  // Gets all the comments from the source code.
  const allComments = sourceCode.getAllComments();

  // Returns `null` early if there are no comments.
  if (allComments.length < 1) return null;

  // Gets the first comment from the source code.
  const firstComment = allComments[0];

  // Returns `null` early if the first comment is a shebang, just in case. (With the understanding that there is no scenario in Next.js where a shebang and a commented directive would be use on the same file, let alone any scenario where a shebang would be used at all.)
  if (firstComment.type === "Shebang") return null;

  // Returns `null` early if the first comment is not on one of the first three lines.
  if (
    firstComment.loc?.start?.line === undefined ||
    firstComment.loc.start.line > 3
  )
    return null;

  // Returns `null` early if the first comment is not on the first column.
  if (
    firstComment.loc?.start?.column === undefined ||
    firstComment.loc.start.column !== 0
  )
    return null;

  // Gets the trimmed raw value of the first comment to account say for the space between "//" and "'use server logics'".
  const firstCommentValueTrimmed = firstComment.value.trim();

  // Checks that the commented directive is correctly written with single or double quotes.
  const stringIsSingleQuotedResults = stringIsSingleQuoted(
    firstCommentValueTrimmed,
  );
  if (!stringIsSingleQuotedResults.success) return null;

  // Retrieves the commented directive without quote to compare it to the value of registered commented directives.
  const { stringQuotesStripped: value } = stringIsSingleQuotedResults;

  // Returns the commented directive when recognized.
  if (commentedDirectivesSet.has(value))
    return /** @type {CommentedDirective} */ (value);

  // Returns `null` as an "error" otherwise. Meaning it's not an error in readonly since it simply ignores these cases, but it is an error in DFA because all targeted modules must have commented directives.
  return null;
};

/* getReactDirectiveFromSourceCode */

/** @public */
export const getReactDirectiveFromSourceCode = (
  /** @type {SourceCode} */ sourceCode,
) => {
  // Gets the AST body to check for the top-of-the-file directive.
  const {
    ast: { body },
  } = sourceCode;

  // Gets the first statement from the source code's Abstract Syntax Tree.
  const firstStatement = body[0];

  // Gets the directive-shaped value of that first statement or `null` otherwise.
  const firstStatementValue =
    firstStatement?.type === "ExpressionStatement" &&
    firstStatement.expression?.type === "Literal" &&
    typeof firstStatement.expression.value === "string"
      ? firstStatement.expression.value
      : null;

  // Considers early a null value as the absence of a React directive.
  if (firstStatementValue === null) return firstStatementValue;

  // The value has to be exactly 'use client', 'use server' or 'use agnostic' in order not to be considered `null` by default, or "server-by-default".
  if (reactDirectivesSet.has(firstStatementValue))
    return /** @type {ReactDirective} */ (firstStatementValue);

  // Unrecognized directives default to `null`, so that non-React directives like "use cache" can be correctly understood as borne from a module without a React directive.
  return null;
};

/* validateCommentedDirective */

const validateCommentedDirectiveWithTsExtension = (
  /** @type {CommentedDirective} */ commentedDirective,
  /** @type {TsExtension} */ tsExtension,
) => {
  const tsExtensionsSet =
    commentedDirectives_tsExtensionsSets[commentedDirective];

  if (tsExtensionsSet.has(tsExtension)) return successTrue;
  else return successFalse;
};

const validateCommentedDirectiveWithReactDirective = (
  /** @type {CommentedDirective} */ commentedDirective,
  /** @type {ReactDirectiveWithNull} */ reactDirective,
) => {
  const expectedReactDirective =
    commentedDirectives_reactDirectives[commentedDirective];

  if (expectedReactDirective === reactDirective) return successTrue;
  else return successFalse;
};

/** @public */
export const validateCommentedDirective = (
  /** @type {CommentedDirective} */ commentedDirective,
  /** @type {SourceCode} */ sourceCode,
  /** @type {TsExtension} */ tsExtension,
  /** @type {ImportRulesReport} */ report,
  /** @type {SourceLocation} */ loc,
) => {
  // Validates the commented directive to its TypeScript extension.
  const validateCommentedDirectiveWithTsExtensionResults =
    validateCommentedDirectiveWithTsExtension(commentedDirective, tsExtension);
  if (!validateCommentedDirectiveWithTsExtensionResults.success) {
    const data = {
      [tsExtensionFailedDataId]:
        commentedDirectives_tsExtensionsMessages[commentedDirective],
    };

    report({ loc, messageId: tsExtensionFailedMessageId, data });
    return validateCommentedDirectiveWithTsExtensionResults;
  }

  // Gets the React directive or lack thereof too.
  const reactDirective = getReactDirectiveFromSourceCode(sourceCode);

  // Validates the commented directive to its React directive.
  const validateCommentedDirectiveWithReactDirectiveResults =
    validateCommentedDirectiveWithReactDirective(
      commentedDirective,
      reactDirective,
    );
  if (!validateCommentedDirectiveWithReactDirectiveResults.success) {
    const data = {
      [reactDirectiveFailedDataId]:
        commentedDirectives_reactDirectivesMessages[commentedDirective],
    };

    report({ loc, messageId: reactDirectiveFailedMessageId, data });
    return validateCommentedDirectiveWithReactDirectiveResults;
  }

  return /** @type {const} */ ({
    commentedDirective,
    reactDirective,
    ...successTrue,
  });
};

/* makeResolver */

/** @public */
export const makeResolver = (
  /** @type {TsconfigResults} */ tsconfigResults,
) => {
  // Gets the absolute tsconfig paths ...
  const absoluteTsConfigPaths = getAbsoluteTsConfigPaths(tsconfigResults);

  // ... to dynamically creates the resolver for the rule.
  const resolver = makeResolverFromAbsoluteTsConfigPaths(absoluteTsConfigPaths);

  return resolver;
};

/** @public */
export const getAbsoluteTsConfigPaths = (
  /** @type {TsconfigResults} */ tsconfigResults,
) => {
  // Retrieves the paths from the governing tsconfig.json.
  const paths = tsconfigResults.config.compilerOptions?.paths ?? {};

  // Turns the retrieved paths into their actual absolute versions.
  const tsconfigDirectoryPath = path.dirname(tsconfigResults.path);
  const absoluteTsConfigPaths = Object.entries(paths).reduce(
    (acc, [alias, targets]) => {
      acc[alias] = targets.map((p) => path.resolve(tsconfigDirectoryPath, p));
      return acc;
    },
    /** @type {Record<string, string[]>} */ ({}),
  );

  return absoluteTsConfigPaths;
};

/** @public */
export const makeResolverFromAbsoluteTsConfigPaths = (
  /** @type {Record<string, string[]>} */ absoluteTsConfigPaths,
) => {
  const resolver = new ResolverFactory({
    extensions: tsExtensions, // needed to resolve TypeScript files (now only checks the commented directives of TS files)
    alias: absoluteTsConfigPaths, // needed to resolve aliased imports
    modules: [], // voluntarily ignoring "node_modules"
  });

  return resolver;
};

/* handleDissimilarExport */

/** @public */
export const handleDissimilarExport = (
  /** @type {CommentedDirective} */ importingFileCommentedDirective,
  /** @type {CommentedDirective} */ importedFileCommentedDirective,
  /** @type {ImportRulesReport} */ report,
  /** @type {SourceLocation} */ loc,
) => {
  // Does nothing further here if the importing file's commented directive is "use agnostic strategies" or "use agnostic conditions", since they already can't import their own modules (and are the only ones who cannot do so).
  if (
    importingFileCommentedDirective === USE_AGNOSTIC_CONDITIONS ||
    importingFileCommentedDirective === USE_AGNOSTIC_STRATEGIES
  )
    return successFalse;

  // Reports on dissimilar commented directives.
  const dissimilarExportRationale = /** @type {string | undefined} */ (
    commentedDirectives_dissimilarExportsMessages[
      importingFileCommentedDirective
    ][importedFileCommentedDirective]
  );

  if (dissimilarExportRationale) {
    const data = {
      [dissimilarExportDataId]: dissimilarExportRationale,
    };

    report({ loc, messageId: dissimilarExportMessageId, data });
    return successFalse;
  }

  return successTrue;
};
