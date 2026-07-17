export type ExportNamedDeclaration = import("../../types/index.ts").ExportNamedDeclaration;
export type ExportAllDeclaration = import("../../types/index.ts").ExportAllDeclaration;
export type ResolverFactory = import("../../types/index.ts").ResolverFactory;
export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
export type ImportRulesReport = import("../../types/index.ts").ImportRulesReport;
export declare const exportNamedDeclarationFlow: (node: ExportNamedDeclaration | ExportAllDeclaration, resolver: ResolverFactory, filename: string, importingFileCommentedDirective: CommentedDirective, report: ImportRulesReport) => void;
export declare const exportAllDeclarationFlow: typeof exportNamedDeclarationFlow;
