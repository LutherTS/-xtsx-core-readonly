/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_LOGICS */
export declare const USE_SERVER_LOGICS: "use server logics";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_LOGICS */
export declare const USE_CLIENT_LOGICS: "use client logics";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_LOGICS */
export declare const USE_AGNOSTIC_LOGICS: "use agnostic logics";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_COMPONENTS */
export declare const USE_SERVER_COMPONENTS: "use server components";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_COMPONENTS */
export declare const USE_CLIENT_COMPONENTS: "use client components";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_COMPONENTS */
export declare const USE_AGNOSTIC_COMPONENTS: "use agnostic components";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_FUNCTIONS */
export declare const USE_SERVER_FUNCTIONS: "use server functions";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_CONTEXTS */
export declare const USE_CLIENT_CONTEXTS: "use client contexts";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_CONDITIONS */
export declare const USE_AGNOSTIC_CONDITIONS: "use agnostic conditions";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_STRATEGIES */
export declare const USE_AGNOSTIC_STRATEGIES: "use agnostic strategies";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES */
export declare const commentedDirectives: readonly ["use server logics", "use client logics", "use agnostic logics", "use server components", "use client components", "use agnostic components", "use server functions", "use client contexts", "use agnostic conditions", "use agnostic strategies"];
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVESSET */
export declare const commentedDirectivesSet: Set<"use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics">;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_COMMENTEDMODULES */
export declare const commentedDirectives_commentedModules: Readonly<{
    "use server logics": "Prime Server Logics Module";
    "use client logics": "Prime Client Logics Module";
    "use agnostic logics": "Prime Agnostic Logics Module";
    "use server components": "Lineal Server Components Module";
    "use client components": "Lineal Client Components Module";
    "use agnostic components": "Lineal Agnostic Components Module";
    "use server functions": "Special Server Functions Module";
    "use client contexts": "Special Client Contexts Module";
    "use agnostic conditions": "Special Agnostic Conditions Module";
    "use agnostic strategies": "Special Agnostic Strategies Module";
}>;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_EXTENSIONRULES */
export declare const commentedDirectives_extensionRules: Readonly<{
    "use server logics": false;
    "use client logics": false;
    "use agnostic logics": false;
    "use server components": true;
    "use client components": true;
    "use agnostic components": true;
    "use server functions": false;
    "use client contexts": true;
    "use agnostic conditions": true;
    "use agnostic strategies": true;
}>;
