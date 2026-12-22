/* data */

import { data } from "./comment-variables/data/index.js";

/* myIgnoresOnly */

const myIgnoresOnly = false; // can be omitted // if `true`, `"**/node_modules/**"` paths will no longer be ignored by default, only the (relative) paths and globs provided in the `ignores` array

/* ignores */

const ignores = ["**/typedefs/**"]; // can be omitted // defaults to ignoring `"**/node_modules/**"`; all ignored paths and globs are relative to the parent directory of this Comment Variables config, and are also taken into account during CLI commands

/* lintConfigImports */

const lintConfigImports = false; // can be omitted // if `true`, userland files imported by this Comment Variables config (config-related files) will no longer be ignored for Comment Variables placeholders resolutions

/* composedVariablesExclusives */

import { enComposedVariablesExclusives } from "./comment-variables/data/en/index.js";
import { frComposedVariablesExclusives } from "./comment-variables/data/fr/index.js";

const composedVariablesExclusives = [
  ...enComposedVariablesExclusives,
  ...frComposedVariablesExclusives,
]; // composed variables allowed; Comment Variables that include `#COMPOSEDVARIABLESEXCLUSIVES#` are implicitly added // defines the Comment Variables whose values must not and will not be affected by the `@comvar/cli`'s `comvar compress` command

/* variations */

import { EN, ENGLISH, FR, FRANÇAIS } from "./comment-variables/index.js";
import { enData } from "./comment-variables/data/en/index.js";
import tsConfigJson from "./tsconfig.json" with { type: "json" };

const variations = /** @type {const} */ ({
  variants: {
    [EN]: { label: ENGLISH },
    [FR]: { label: FRANÇAIS },
  }, // Defines all variants that have matching variations duly defined within the top-level keys of `data`.
  variant: EN, // Defines the current variant that Comment Variables currently resolves to.
  referenceData: enData, // Defines the reference variation that all other variations need to have (or aim to have) matching keys with. Requires a JavaScript variable as it needs to be the exact same object as the one referenced at `data[variations.referenceVariant]`.
  referenceVariant: EN, // Defines the variant of the reference variation.
  allowIncompleteVariations: true, // Defines the behavior of the error handling in case of variations that do not match one-to-one with the reference variation. If `true`, allows incomplete variations data to remain. If `false`, errors and guides the fixing of missing variations data (while ignoring composed variables exclusives).
  public: [EN, FR], // can be omitted, otherwise must include `variations.referenceVariant` as its first element // Defines which variants' `#PUBLIC#` Comment Variables should be publicly available through `comments.config.public.mjs` and `comments.config.public.json`.
  docCommandData: {
    declarationDir: tsConfigJson.compilerOptions.declarationDir,
    rootDir: tsConfigJson.compilerOptions.rootDir,
  }, // can be omitted // Defines the declarations directory and the root directory relative to this configuration file for the `comvar doc` command, which reapplies your library's public Comment Variables as documentation to the applicable exported members of your API.
});

/* libraryVariables */

import { resolvedPublicData as coreReadonlyCommentVariablesData } from "./comments.config.public.mjs";

import errorHandlingCommentVariablesData from "@lutherts/error-handling/comments.config.public.json" with { type: "json" };
import getSourceCodeCommentVariablesData from "@lutherts/get-sourcecode/comments.config.public.json" with { type: "json" };

const libraryVariables = {
  [coreReadonlyCommentVariablesData.libraryKey]:
    coreReadonlyCommentVariablesData.libraryVariations,

  [errorHandlingCommentVariablesData.libraryKey]:
    errorHandlingCommentVariablesData.libraryVariations,
  [getSourceCodeCommentVariablesData.libraryKey]:
    getSourceCodeCommentVariablesData.libraryVariations,
}; // can be omitted

/* otherVariations */

const otherVariations = {
  variants: {
    [EN]: ["en"],
    [FR]: ["fr"],
  },
  variant: EN,
};

/* templateFunctions */

import { templateFunctions } from "./comment-variables/template-functions/index.js"; // can be omitted

/* runtimeVariables */

import { runtimeVariables } from "./comment-variables/runtime-variables/index.js"; // can be omitted

/* config */

const config = {
  data,
  myIgnoresOnly,
  ignores,
  lintConfigImports,
  composedVariablesExclusives,
  variations,
  libraryVariables,
  otherVariations,
  templateFunctions,
  runtimeVariables,
};

export default config;
