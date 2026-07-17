export type ImportDeclaration = import("../../types/index.ts").ImportDeclaration;
export type ImportExpression = import("../../types/index.ts").ImportExpression;
export type ResolverFactory = import("../../types/index.ts").ResolverFactory;
export type CommentedDirective = import("../../types/index.ts").CommentedDirective;
export type ImportRulesReport = import("../../types/index.ts").ImportRulesReport;
export type SourceLocation = import("../../types/index.ts").SourceLocation;
export declare const importDeclarationFlow: (node: ImportDeclaration, resolver: ResolverFactory, filename: string, importingFileCommentedDirective: CommentedDirective, report: ImportRulesReport) => void;
export declare const importExpressionFlow: (node: ImportExpression, resolver: ResolverFactory, filename: string, importingFileCommentedDirective: CommentedDirective, report: ImportRulesReport) => void;
