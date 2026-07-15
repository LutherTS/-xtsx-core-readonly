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

export const tsExtensions = /** @type {const} */ ([
  ".ts",
  ".mts",
  ".cts",
  ".tsx",
  ".mtsx",
  ".ctsx",
]);

export const tsExtensionsSet = new Set(tsExtensions);
