import { defineConfig } from "eslint/config";

import { dfaReadonlyConfig } from "./source/eslint/configs/dfa-readonly.js";
// import { dfaReadonlyConfig } from "./tsdown/library/index.mjs";

const eslintConfig = defineConfig([{ ...dfaReadonlyConfig }]);

export default eslintConfig;
