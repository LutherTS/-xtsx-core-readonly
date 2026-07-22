import { defineConfig } from "eslint/config";

// import { dfaReadonlyConfig } from "./source/eslint/configs/dfa-readonly.js";
import { dfaReadonlyConfig } from "./tsdown/library/index.mjs";

import { tsExtensions } from "./source/library/constants/index.js";

const files = tsExtensions.map(
  (e) => /** @type {const} */ (`source/tests/suites/**/*${e}`),
);

const eslintConfig = defineConfig([{ ...dfaReadonlyConfig, files }]);

export default eslintConfig;
