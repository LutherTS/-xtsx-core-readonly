// The Comment Variables config template generated in case no config file has been found.

/* variants and labels */

const EN = "en";
const ENGLISH = "English";

const FR = "fr";
const FRANÇAIS = "français";

/* data */

const enData = Object.freeze({
  comment:
    "This is a comment." /* variations: $COMMENT#COMMENT / core: $COMMENT#EN#COMMENT */,
  alias:
    "EN#COMMENT" /* variations: $COMMENT#ALIAS / core: $COMMENT#EN#ALIAS */,
  composed:
    "$COMMENT#EN#COMMENT $COMMENT#EN#COMMENTS#YES. $COMMENT#EN#ALIAS" /* variations: $COMMENT#COMPOSED / core: $COMMENT#EN#COMPOSED */,
  comments: Object.freeze({
    yes: "Yes" /* variations: $COMMENT#COMMENTS#YES / core: $COMMENT#EN#COMMENTS#YES */,
    no: "No." /* variations: $COMMENT#COMMENTS#NO / core: $COMMENT#EN#COMMENTS#NO */,
  }),
});

const frData = Object.freeze({
  comment:
    "Ceci est un commentaire." /* variations: $COMMENT#COMMENT / core: $COMMENT#FR#COMMENT */,
  alias:
    "FR#COMMENT" /* variations: $COMMENT#ALIAS / core: $COMMENT#FR#ALIAS */,
  composed:
    "$COMMENT#FR#COMMENT $COMMENT#FR#COMMENTS#YES. $COMMENT#FR#ALIAS" /* variations: $COMMENT#COMPOSED / core: $COMMENT#FR#COMPOSED */,
  comments: Object.freeze({
    yes: "Oui" /* variations: $COMMENT#COMMENTS#YES / core: $COMMENT#FR#COMMENTS#YES */,
    no: "Non." /* variations: $COMMENT#COMMENTS#NO / core: $COMMENT#FR#COMMENTS#NO */,
  }),
});

const data = Object.freeze({
  [EN]: enData,
  [FR]: frData,
});

/* myIgnoresOnly */

const myIgnoresOnly = false; // can be omitted // if `true`, `"**/node_modules/**"` paths will no longer be ignored by default, only the (relative) paths and globs provided in the `ignores` array

/* ignores */

const ignores = ["**/typedefs/**"]; // can be omitted // defaults to ignoring `"**/node_modules/**"`; all ignored paths and globs are relative to the parent directory of this Comment Variables config, and are also taken into account during CLI commands

/* lintConfigImports */

const lintConfigImports = false; // can be omitted // if `true`, userland files imported by this Comment Variables config (config-related files) will no longer be ignored for Comment Variables placeholders resolutions

/* composedVariablesExclusives */

const enComposedVariablesExclusives = /** @type {string[]} */ ([
  "EN#COMMENTS#YES",
]);
const frComposedVariablesExclusives = /** @type {string[]} */ ([
  "FR#COMMENTS#YES",
]);

const composedVariablesExclusives = [
  ...enComposedVariablesExclusives,
  ...frComposedVariablesExclusives,
]; // composed variables allowed; Comment Variables that include `#COMPOSEDVARIABLESEXCLUSIVES#` are implicitly added // defines the Comment Variables whose values must not and will not be affected by the `@comvar/cli`'s `comvar compress` command

/* variations */

import tsConfigJson from "./tsconfig.json" with { type: "json" };

const variations = Object.freeze({
  variants: Object.freeze({
    [EN]: Object.freeze({ label: ENGLISH }),
    [FR]: Object.freeze({ label: FRANÇAIS }),
  }), // Defines all variants that have matching variations duly defined within the top-level keys of `data`.
  variant: EN, // Defines the current variant that Comment Variables currently resolves to.
  referenceData: enData, // Defines the reference variation that all other variations need to have (or aim to have) matching keys with. Requires a JavaScript variable as it needs to be the exact same object as the one referenced at `data[variations.referenceVariant]`.
  referenceVariant: EN, // Defines the variant of the reference variation.
  allowIncompleteVariations: true, // Defines the behavior of the error handling in case of variations that do not match one-to-one with the reference variation. If `true`, allows incomplete variations data to remain. If `false`, errors and guides the fixing of missing variations data (while ignoring composed variables exclusives).
  public: [EN, FR], // can be omitted, otherwise must include `variations.referenceVariant` as its first element // Defines which variants' `#PUBLIC#` Comment Variables should be publicly available through `comments.config.public.mjs` and `comments.config.public.json`.
  docCommandData: Object.freeze({
    declarationDir: tsConfigJson.compilerOptions.declarationDir,
    rootDir: tsConfigJson.compilerOptions.rootDir,
  }), // can be omitted // Defines the declarations directory and the root directory relative to this configuration file for the `comvar doc` command, which reapplies your library's public Comment Variables as documentation to the applicable exported members of your API.
});

/* libraries */

import { commentVariablesData as errorHandlingCommentVariablesData } from "@lutherts/error-handling";

const libraries = {
  [errorHandlingCommentVariablesData.libraryKey]:
    errorHandlingCommentVariablesData.libraryVariations.EN,
}; // can be omitted // enables internationalized JSDoc with compatible libraries

/* config */

const config = {
  data,
  myIgnoresOnly,
  ignores,
  lintConfigImports,
  composedVariablesExclusives,
  variations,
  libraries,
};

export default config;

// Just flip the `variations.variant` key back and forth between `EN` and `FR` and see what happens when running commands via the CLI and when hovering on the accompanying `comments.example.js` file that has also been generated.

// The `comvar resolve` command resolves Comment Variables placeholers into comments.
// The `comvar compress` command compresses comments into Comment Variables placeholders.
// The `comvar placeholders` command generates Comment Variables placeholders right next to where their values are canonically defined.
// The `comvar doc` command accurately annotates your API's declaration files with the public Comment Variables made available via `variations.public`. (Requires `"removeComments": true,` in `tsconfig.json` to take ownership of the comments applied in declaration files.)

// Hover resolutions take effect through the dedicated VS Code extension for Comment Variables.
