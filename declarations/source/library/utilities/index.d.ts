export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKESPECIFICVIOLATIONMESSAGE */
export declare const makeSpecificViolationMessage: <T extends CommentedDirective, U extends CommentedDirective, V extends string>(importingFileCommentedDirective: T, importedFileCommentedDirective: U, cannotMessage: V) => `In this context, ${Readonly<{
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
}>[T]}s are not allowed to import ${Readonly<{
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
}>[U]}s. ${V}`;
