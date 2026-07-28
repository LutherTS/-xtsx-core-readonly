import { ResolverFactory } from "oxc-resolver";
export type SourceCode = import("../../types/index.ts").SourceCode;
export type JsExtension = import("../../types/index.ts").JsExtension;
export type TsExtension = import("../../types/index.ts").TsExtension;
export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
export type ReactDirective = import("../../types/index.ts").ReactDirective;
export type ReactDirectiveWithNull = import("../../types/index.ts").ReactDirectiveWithNull;
export type TsconfigResults = import("../../types/index.ts").TsconfigResults;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETTSEXTENSIONFROMFILENAME */
export declare const getTsExtensionFromFilename: (filename: string) => Readonly<{
    success: false;
}> | {
    readonly success: true;
    readonly tsExtension: TsExtension;
};
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETCOMMENTEDDIRECTIVEFROMSOURCECODE */
export declare const getCommentedDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics" | null;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETREACTDIRECTIVEFROMSOURCECODE */
export declare const getReactDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic" | "use client" | "use server" | null;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVEWITHTSEXTENSION */
export declare const validateCommentedDirectiveWithTsExtension: (commentedDirective: CommentedDirective, tsExtension: TsExtension) => Readonly<{
    success: false;
}> | Readonly<{
    success: true;
}>;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVEWITHREACTDIRECTIVE */
export declare const validateCommentedDirectiveWithReactDirective: (commentedDirective: CommentedDirective, reactDirective: ReactDirectiveWithNull) => Readonly<{
    success: false;
}> | Readonly<{
    success: true;
}>;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVER */
export declare const makeResolver: (tsconfigResults: TsconfigResults) => ResolverFactory;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#HIGHLIGHTFIRSTLINEOFCODE */
export declare const highlightFirstLineOfCode: (sourceCode: SourceCode) => {
    readonly start: {
        readonly line: 1;
        readonly column: 0;
    };
    readonly end: {
        readonly line: 1;
        readonly column: number;
    };
};
