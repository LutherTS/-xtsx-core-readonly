export type Config = import("../../types/index.js").Config;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYCONFIG */
export declare const dfaReadonlyConfig: {
    plugins: {
        "dfa-readonly-plugin": {
            rules: {
                "import-rules-rule": import("../../types/index.js").ImportRulesRule;
            };
        };
    };
    rules: {
        [x: string]: "warn";
    };
    languageOptions: {
        readonly parser: unknown;
        readonly parserOptions: {
            readonly ecmaFeatures: {
                readonly jsx: true;
            };
        };
    };
    linterOptions: {
        readonly noInlineConfig: true;
    };
};
