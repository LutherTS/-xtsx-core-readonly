/* JavaScript extensions */

export const jsExtensions = /** @type {const} */ ([
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".mjsx",
  ".cjsx",
]);

export const jsExtensionsSet = new Set(jsExtensions);

/* TypeScript extensions */

export const tsOriginalExtensions = /** @type {const} */ ([
  ".ts",
  ".mts",
  ".cts",
]);

export const tsOriginalExtensionsSet = new Set(tsOriginalExtensions);

export const tsReactExtensions = /** @type {const} */ ([
  ".tsx",
  ".mtsx",
  ".ctsx",
]);

export const tsReactExtensionsSet = new Set(tsReactExtensions);

export const tsExtensions = /** @type {const} */ ([
  ...tsOriginalExtensions,
  ...tsReactExtensions,
]);

export const tsExtensionsSet = new Set(tsExtensions);
