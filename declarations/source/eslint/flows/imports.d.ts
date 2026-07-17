export type ImportDeclaration = import("../../types/index.ts").ImportDeclaration;
export type ImportExpression = import("../../types/index.ts").ImportExpression;
export type ResolverFactory = import("../../types/index.ts").ResolverFactory;
export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
export type ImportRulesReport = import("../../types/index.ts").ImportRulesReport;
export type SourceLocation = import("../../types/index.ts").SourceLocation;
export declare const importSubFlow: (importPath: string, resolver: ResolverFactory, filename: string, importingFileCommentedDirective: CommentedDirective, report: ImportRulesReport, loc: SourceLocation) => Readonly<{
    success: false;
}> | {
    readonly success: true;
    readonly importedFileCommentedDirective: "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics";
};
export declare const importDeclarationFlow: (node: ImportDeclaration, resolver: ResolverFactory, filename: string, importingFileCommentedDirective: CommentedDirective, report: ImportRulesReport) => void;
export declare const importExpressionFlow: (node: ImportExpression, resolver: ResolverFactory, filename: string, importingFileCommentedDirective: CommentedDirective, report: ImportRulesReport) => void;
