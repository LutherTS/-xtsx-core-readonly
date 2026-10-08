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

/* libraries */

import { resolvedPublicData as coreReadonlyCommentVariablesData } from "./comments.config.public.mjs";

import { commentVariablesData as errorHandlingCommentVariablesData } from "@lutherts/error-handling";
import { commentVariablesData as getSourceCodeCommentVariablesData } from "@lutherts/get-sourcecode";

const libraries = {
  [coreReadonlyCommentVariablesData.libraryKey]:
    coreReadonlyCommentVariablesData.libraryVariations.FR,

  [errorHandlingCommentVariablesData.libraryKey]:
    errorHandlingCommentVariablesData.libraryVariations.EN,
  [getSourceCodeCommentVariablesData.libraryKey]:
    getSourceCodeCommentVariablesData.libraryVariations.EN,
}; // can be omitted // enables internationalized JSDoc with compatible libraries

/* sharedVariables */

const sharedVariables = undefined; // can be omitted

// /* templateFunctions */

// const templateFunctions = {
//   [EN]: {
//     // #DISSIMILAREXPORT#
//     dissimilarExport: {
//       beforeComposed: (/** @type {string} */ string) => {
//         const parts = string.split("§");
//         const partA = parts[0];
//         const partB = parts[1];
//         const partC = parts[2];

//         return /** @type {const} */ (
//           `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDB \`'${partA}'\` $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDC \`'${partB}'\` $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDD ${partC}s $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDE`
//         );
//       },
//       afterComposed: (/** @type {string} */ string) => string,
//     },
//   },
// }; // can be omitted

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
  libraries,
  sharedVariables,
  templateFunctions,
  runtimeVariables,
};

export default config;
