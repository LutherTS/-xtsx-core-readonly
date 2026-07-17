export type SourceCode = import("../../types/index.js").SourceCode;
export declare const importingFileFlow: (filename: string, sourceCode: SourceCode) => Readonly<{
    success: false;
}> | {
    readonly success: true;
    readonly importingFileCommentedDirective: "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics";
    readonly resolver: import("oxc-resolver").ResolverFactory;
};
