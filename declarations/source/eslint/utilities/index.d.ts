export type SourceCode = import("../../types/index.ts").SourceCode;
export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
export type ReactDirective = import("../../types/index.ts").ReactDirective;
export declare const getTsExtensionFromFilename: (filename: string) => {
    readonly success: true;
    readonly extension: string;
    readonly isTypeScriptExtension: true;
} | {
    readonly success: false;
    readonly extension: string;
    readonly isTypeScriptExtension: false;
} | {
    readonly success: false;
    readonly extension: string;
    readonly isTypeScriptExtension: null;
};
export declare const getCommentedDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics" | null;
export declare const getReactDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic" | "use client" | "use server" | null;
