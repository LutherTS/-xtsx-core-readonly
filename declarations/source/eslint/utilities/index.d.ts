import { ResolverFactory } from "oxc-resolver";
export type SourceCode = import("../../types/index.ts").SourceCode;
export type TsExtension = import("../../types/index.ts").TsExtension;
export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
export type ReactDirective = import("../../types/index.ts").ReactDirective;
export type ReactDirectiveWithNull = import("../../types/index.ts").ReactDirectiveWithNull;
export type TsconfigResults = import("../../types/index.ts").TsconfigResults;
export type ImportRulesReport = import("../../types/index.ts").ImportRulesReport;
export type SourceLocation = import("../../types/index.ts").SourceLocation;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETTSEXTENSIONFROMFILENAME */
export declare const getTsExtensionFromFilename: (filename: string) => {
    readonly success: false;
} | {
    readonly success: true;
    readonly tsExtension: TsExtension;
};
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETCOMMENTEDDIRECTIVEFROMSOURCECODE */
export declare const getCommentedDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics" | null;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETREACTDIRECTIVEFROMSOURCECODE */
export declare const getReactDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic" | "use client" | "use server" | null;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVE */
export declare const validateCommentedDirective: (commentedDirective: CommentedDirective, sourceCode: SourceCode, tsExtension: TsExtension, report: ImportRulesReport, loc: SourceLocation) => {
    readonly success: false;
} | {
    readonly success: true;
    readonly commentedDirective: "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics";
    readonly reactDirective: "use agnostic" | "use client" | "use server" | null;
};
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVER */
export declare const makeResolver: (tsconfigResults: TsconfigResults) => ResolverFactory;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETABSOLUTETSCONFIGPATHS */
export declare const getAbsoluteTsConfigPaths: (tsconfigResults: TsconfigResults) => Record<string, string[]>;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVERFROMABSOLUTETSCONFIGPATHS */
export declare const makeResolverFromAbsoluteTsConfigPaths: (absoluteTsConfigPaths: Record<string, string[]>) => ResolverFactory;
/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#HANDLEDISSIMILAREXPORT */
export declare const handleDissimilarExport: (importingFileCommentedDirective: CommentedDirective, importedFileCommentedDirective: CommentedDirective, report: ImportRulesReport, loc: SourceLocation) => {
    readonly success: false;
} | {
    readonly success: true;
};
