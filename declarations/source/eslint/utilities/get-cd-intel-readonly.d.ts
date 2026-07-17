export type SourceCode = import("../../types/index.ts").SourceCode;
export type TsExtension = import("../../types/index.ts").TsExtension;
export declare const getCommentedDirectiveIntelReadonly: (sourceCode: SourceCode, tsExtension: TsExtension) => Readonly<{
    success: false;
}> | {
    readonly success: true;
    readonly commentedDirective: "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics";
    readonly reactDirective: "use agnostic" | "use client" | "use server" | null;
};
