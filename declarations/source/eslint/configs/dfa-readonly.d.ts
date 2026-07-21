export type Config = import("../../types/index.js").Config;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYCONFIG */
export declare const dfaReadonlyConfig: {
    plugins: {
        "dfa-readonly-plugin": {
            readonly rules: {
                readonly "import-rules-rule": import("../../types/index.js").ImportRulesRule;
            };
        };
    };
    rules: {
        [x: string]: "warn";
    };
};
