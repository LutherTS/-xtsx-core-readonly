/* JavaScript extensions */

/** @public */
export const jsExtensions = /** @type {const} */ ([
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".mjsx",
  ".cjsx",
]);

/** @public */
export const jsExtensionsSet = new Set(jsExtensions);

/* TypeScript extensions */

/** @public */
export const tsOriginalExtensions = /** @type {const} */ ([
  ".ts",
  ".mts",
  ".cts",
]);

/** @public */
export const tsOriginalExtensionsSet = new Set(tsOriginalExtensions);

/** @public */
export const tsReactExtensions = /** @type {const} */ ([
  ".tsx",
  ".mtsx",
  ".ctsx",
]);

/** @public */
export const tsReactExtensionsSet = new Set(tsReactExtensions);

/** @public */
export const tsExtensions = /** @type {const} */ ([
  ...tsOriginalExtensions,
  ...tsReactExtensions,
]);

/** @public */
export const tsExtensionsSet = new Set(tsExtensions);
