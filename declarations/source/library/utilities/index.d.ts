export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKESPECIFICVIOLATIONMESSAGE */
export declare const makeSpecificViolationMessage: <T extends CommentedDirective, U extends CommentedDirective, V extends string>(importingFileCommentedDirective: T, importedFileCommentedDirective: U, cannotMessage: V) => `In this context, ${{
    readonly "use server logics": "Prime Server Logics Module";
    readonly "use client logics": "Prime Client Logics Module";
    readonly "use agnostic logics": "Prime Agnostic Logics Module";
    readonly "use server components": "Lineal Server Components Module";
    readonly "use client components": "Lineal Client Components Module";
    readonly "use agnostic components": "Lineal Agnostic Components Module";
    readonly "use server functions": "Special Server Functions Module";
    readonly "use client contexts": "Special Client Contexts Module";
    readonly "use agnostic conditions": "Special Agnostic Conditions Module";
    readonly "use agnostic strategies": "Special Agnostic Strategies Module";
}[T]}s are not allowed to import ${{
    readonly "use server logics": "Prime Server Logics Module";
    readonly "use client logics": "Prime Client Logics Module";
    readonly "use agnostic logics": "Prime Agnostic Logics Module";
    readonly "use server components": "Lineal Server Components Module";
    readonly "use client components": "Lineal Client Components Module";
    readonly "use agnostic components": "Lineal Agnostic Components Module";
    readonly "use server functions": "Special Server Functions Module";
    readonly "use client contexts": "Special Client Contexts Module";
    readonly "use agnostic conditions": "Special Agnostic Conditions Module";
    readonly "use agnostic strategies": "Special Agnostic Strategies Module";
}[U]}s. ${V}`;
