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
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSSETS */
export declare const commentedDirectives_tsExtensionsSets: Readonly<{
    "use server logics": Set<".cts" | ".mts" | ".ts">;
    "use client logics": Set<".cts" | ".mts" | ".ts">;
    "use agnostic logics": Set<".cts" | ".mts" | ".ts">;
    "use server components": Set<".ctsx" | ".mtsx" | ".tsx">;
    "use client components": Set<".ctsx" | ".mtsx" | ".tsx">;
    "use agnostic components": Set<".ctsx" | ".mtsx" | ".tsx">;
    "use server functions": Set<".cts" | ".mts" | ".ts">;
    "use client contexts": Set<".ctsx" | ".mtsx" | ".tsx">;
    "use agnostic conditions": Set<".ctsx" | ".mtsx" | ".tsx">;
    "use agnostic strategies": Set<".ctsx" | ".mtsx" | ".tsx">;
}>;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSMESSAGES */
export declare const commentedDirectives_tsExtensionsMessages: Readonly<{
    "use server logics": "In this context, Prime Server Logics Modules must not have React JSX extensions (like `.tsx`).";
    "use client logics": "In this context, Prime Client Logics Modules must not have React JSX extensions (like `.tsx`).";
    "use agnostic logics": "In this context, Prime Agnostic Logics Modules must not have React JSX extensions (like `.tsx`).";
    "use server components": "In this context, Lineal Server Components Modules must have React JSX extensions (such as `.tsx`).";
    "use client components": "In this context, Lineal Client Components Modules must have React JSX extensions (such as `.tsx`).";
    "use agnostic components": "In this context, Lineal Agnostic Components Modules must have React JSX extensions (such as `.tsx`).";
    "use server functions": "In this context, Special Server Functions Modules must not have React JSX extensions (like `.tsx`).";
    "use client contexts": "In this context, Special Client Contexts Modules must have React JSX extensions (such as `.tsx`).";
    "use agnostic conditions": "In this context, Special Agnostic Conditions Modules must have React JSX extensions (such as `.tsx`).";
    "use agnostic strategies": "In this context, Special Agnostic Strategies Modules must have React JSX extensions (such as `.tsx`).";
}>;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#NODIRECTIVE */
export declare const noDirective: null;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER */
export declare const USE_SERVER: "use server";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT */
export declare const USE_CLIENT: "use client";
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC */
export declare const USE_AGNOSTIC: "use agnostic";
export declare const reactDirectives: readonly ["use server", "use client", "use agnostic"];
export declare const reactDirectivesSet: Set<"use agnostic" | "use client" | "use server">;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVES */
export declare const commentedDirectives_reactDirectives: Readonly<{
    "use server logics": null;
    "use client logics": "use client";
    "use agnostic logics": "use agnostic";
    "use server components": null;
    "use client components": "use client";
    "use agnostic components": "use agnostic";
    "use server functions": "use server";
    "use client contexts": "use client";
    "use agnostic conditions": null;
    "use agnostic strategies": null;
}>;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVESMESSAGES */
export declare const commentedDirectives_reactDirectivesMessages: Readonly<{
    "use server logics": "In this context, Prime Server Logics Modules must have no React directive.";
    "use client logics": "In this context, Prime Client Logics Modules must have the `\"use client\"` React directive.";
    "use agnostic logics": "In this context, Prime Agnostic Logics Modules must have the `\"use agnostic\"` React directive.";
    "use server components": "In this context, Lineal Server Components Modules must have no React directive.";
    "use client components": "In this context, Lineal Client Components Modules must have the `\"use client\"` React directive.";
    "use agnostic components": "In this context, Lineal Agnostic Components Modules must have the `\"use agnostic\"` React directive.";
    "use server functions": "In this context, Special Server Functions Modules must have the `\"use server\"` React directive.";
    "use client contexts": "In this context, Special Client Contexts Modules must have the `\"use client\"` React directive.";
    "use agnostic conditions": "In this context, Special Agnostic Conditions Modules must have no React directive.";
    "use agnostic strategies": "In this context, Special Agnostic Strategies Modules must have no React directive.";
}>;
