import type { getTsconfig } from 'get-tsconfig';
import { ResolverFactory } from 'oxc-resolver';
import { SourceCode as SourceCode_2 } from 'eslint';
import type { TSESLint } from '@typescript-eslint/utils';
import type { TSESTree } from '@typescript-eslint/utils';

declare const blockedImportMessageId: "blockedImportMessageId";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVE */
export declare type CommentedDirective = (typeof commentedDirectives)[number];

declare type CommentedDirective_2 = CommentedDirective;

declare type CommentedDirective_3 = CommentedDirective;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES */
export declare const commentedDirectives: readonly ["use server logics", "use client logics", "use agnostic logics", "use server components", "use client components", "use agnostic components", "use server functions", "use client contexts", "use agnostic conditions", "use agnostic strategies"];

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_ALLOWEDIMPORTS */
export declare const commentedDirectives_allowedImports: {
    readonly "use server logics": {
        readonly "use server logics": "Prime Server Logics can compose with one another.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the server just like they can on the client.";
        readonly "use server components": "Lineal Server Components are OK to be composed with Prime Server Logics as long as the importing Prime Server Logics Module, by convention, does not export React components.";
        readonly "use agnostic components": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
        readonly "use server functions": "Special Server Functions, being able to import one another, can do so via Prime Server Logics, despite how superfluous this method may seem at first glance.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
    };
    readonly "use client logics": {
        readonly "use client logics": "Prime Client Logics can compose with one another.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the client just like they can on the server.";
        readonly "use client components": "Lineal Client Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.";
        readonly "use agnostic components": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
        readonly "use server functions": "Special Server Functions can technically be assigned to Lineal Client Components being tinkered with within Prime Client Logics Modules.";
        readonly "use client contexts": "Special Client Contexts Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
    };
    readonly "use agnostic logics": {
        readonly "use agnostic logics": "Prime Agnostic Logics can compose with one another.";
        readonly "use agnostic components": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
    };
    readonly "use server components": {
        readonly "use server logics": "Prime Server Logics, being from the server, can safely support Lineal Server Components.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the server just like they can on the client.";
        readonly "use server components": "Lineal Server Components can compose with one another.";
        readonly "use client components": "Lineal Client Components can be nested inside Lineal Server Components to create client boundaries.";
        readonly "use agnostic components": "Lineal Agnostic Components can run safely on the server just like they can on the client.";
        readonly "use server functions": "Special Server Functions can be passed to imported Lineal Client Components and imported Special Client Contexts Components within Lineal Server Components Modules, even though Lineal Server Components Modules and Lineal Server Components can make their own Special Server Functions through inline `'use server'` directives.";
        readonly "use client contexts": "Special Client Contexts Components can be nested inside Lineal Server Components to pass through child Lineal Server Components and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
    };
    readonly "use client components": {
        readonly "use client logics": "Prime Client Logics, being from the client, can safely support Lineal Client Components.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the client just like they can on the server.";
        readonly "use client components": "Lineal Client Components can compose with one another.";
        readonly "use agnostic components": "Lineal Agnostic Components can run safely on the client just like they can on the server.";
        readonly "use server functions": "Special Server Functions can be specifically triggered by Lineal Client Components.";
        readonly "use client contexts": "Special Client Contexts Components can effectively become Lineal and render their children only on the client by being the children of Lineal Client Components.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
    };
    readonly "use agnostic components": {
        readonly "use agnostic logics": "Prime Agnostic Logics, being agnostic-environment logic, can safely support Lineal Agnostic Components.";
        readonly "use client components": "Lineal Client Components can be nested inside Lineal Agnostic Components to create client boundaries.";
        readonly "use agnostic components": "Lineal Agnostic Components can compose with one another.";
        readonly "use server functions": "Special Server Functions can be passed to Lineal Client Components and to Special Client Contexts Components as props when such components are also legally imported in Lineal Agnostic Components Modules.";
        readonly "use client contexts": "Special Client Contexts Components can be nested inside Lineal Agnostic Components to pass through child Lineal Server Components when still on the Server Tree, and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
    };
    readonly "use server functions": {
        readonly "use server logics": "Prime Server Logics, being from the server, can safely support Special Server Functions.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the server just like they can on the client.";
        readonly "use server functions": "Special Server Functions can compose with one another.";
    };
    readonly "use client contexts": {
        readonly "use client logics": "Prime Client Logics, being from the client, can safely support Special Client Contexts Components.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the client just like they can on the server.";
        readonly "use client components": "Lineal Client Components can create client boundaries within Special Client Contexts Components.";
        readonly "use agnostic components": "Lineal Agnostic Components can run safely on the client just like they can on the server.";
        readonly "use server functions": "Special Server Functions can be specifically triggered by Special Client Contexts Components.";
        readonly "use client contexts": "Special Client Contexts Components can compose with one another.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
    };
    readonly "use agnostic conditions": {
        readonly "use server logics": "Prime Server Logics are to be paired as server-side logics with client-side logics to form Special Agnostic Conditions Logics. The server-side logic is always the first assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
        readonly "use client logics": "Prime Client Logics are to be paired as client-side logics with server-side logics to form Special Agnostic Conditions Logics. The client-side logic is always the last assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
        readonly "use agnostic logics": "Prime Agnostic Logics can take the place of server-side logics and/or client-side logics to form Special Agnostic Conditions Logics. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
        readonly "use server components": "Lineal Server Components are to be paired as server-side components with client-side components to form Special Agnostic Conditions Components. The server-side component is always the first assigned. The exported component's name should be in PascalCase, like `ReactComponent`.";
        readonly "use client components": "Lineal Client Components are to be paired as client-side components with server-side components to form Special Agnostic Conditions Components. The client-side component is always the last assigned. The exported component's name should be in PascalCase, like `ReactComponent`.";
        readonly "use agnostic components": "Lineal Agnostic Components can take the place of server-side components and/or client-side components to form Special Agnostic Conditions Components. The exported component's name should be in PascalCase, like `ReactComponent`.";
        readonly "use client contexts": "Special Client Contexts Components can be used as client-side arguments for Special Agnostic Conditions Components notably as counterparts to similar pass-through components selected as server-side arguments.";
    };
    readonly "use agnostic strategies": {
        readonly "use server logics": "Prime Server Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use client logics": "Prime Client Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use agnostic logics": "Prime Agnostic Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use server components": "Lineal Server Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use client components": "Lineal Client Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use agnostic components": "Lineal Agnostic Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use server functions": "Special Server Functions Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use client contexts": "Special Client Contexts Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_BLOCKEDIMPORTS */
export declare const commentedDirectives_blockedImports: {
    readonly "use server logics": {
        readonly "use client logics": "In this context, Prime Server Logics Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics should never leak to the server.";
        readonly "use client components": "In this context, Prime Server Logics Modules are not allowed to import Lineal Client Components Modules. Lineal Client Components cannot be tinkered with on the server.";
        readonly "use client contexts": "In this context, Prime Server Logics Modules are not allowed to import Special Client Contexts Modules. Special Client Contexts Components cannot be tinkered with on the server.";
        readonly "use agnostic strategies": "In this context, Prime Server Logics Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use client logics": {
        readonly "use server logics": "In this context, Prime Client Logics Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics should never leak to the client.";
        readonly "use server components": "In this context, Prime Client Logics Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components cannot be tinkered with on the client.";
        readonly "use agnostic strategies": "In this context, Prime Client Logics Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic logics": {
        readonly "use server logics": "In this context, Prime Agnostic Logics Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics cannot run on both the server and the client.";
        readonly "use client logics": "In this context, Prime Agnostic Logics Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics cannot run on both the client and the server.";
        readonly "use server components": "In this context, Prime Agnostic Logics Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components cannot be tinkered with on both the server and the client.";
        readonly "use client components": "In this context, Prime Agnostic Logics Modules are not allowed to import Lineal Client Components Modules. Lineal Client Components cannot be tinkered with on both the client and the server.";
        readonly "use server functions": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Server Functions Modules. Special Server Functions can be modified on the server and on the client, but their use cases on both environments are not one-to-one compatible, since they're being addressed as functions on the server and as references on the client.";
        readonly "use client contexts": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Client Contexts Modules. Special Client Contexts Components cannot be tinkered with on both the client and the server.";
        readonly "use agnostic conditions": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use server components": {
        readonly "use client logics": "In this context, Lineal Server Components Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics should never leak to the server.";
        readonly "use agnostic strategies": "In this context, Lineal Server Components Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use client components": {
        readonly "use server logics": "In this context, Lineal Client Components Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics should never leak to the client.";
        readonly "use server components": "In this context, Lineal Client Components Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components cannot be the children of Lineal Client Components.";
        readonly "use agnostic strategies": "In this context, Lineal Client Components Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic components": {
        readonly "use server logics": "In this context, Lineal Agnostic Components Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics cannot run on both the server and the client.";
        readonly "use client logics": "In this context, Lineal Agnostic Components Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics cannot run on both the client and the server.";
        readonly "use server components": "In this context, Lineal Agnostic Components Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components, unlike Lineal Client Components, cannot make silos of their own on the opposing environment (the client in this case), and therefore cannot be executed agnostically from both the server and the client.";
        readonly "use agnostic conditions": "In this context, Lineal Agnostic Components Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Lineal Agnostic Components Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use server functions": {
        readonly "use client logics": "In this context, Special Server Functions Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics should never leak to the server.";
        readonly "use server components": "In this context, Special Server Functions Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use client components": "In this context, Special Server Functions Modules are not allowed to import Lineal Client Components Modules. Lineal Client Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use agnostic components": "In this context, Special Server Functions Modules are not allowed to import Lineal Agnostic Components Modules. Lineal Agnostic Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use client contexts": "In this context, Special Server Functions Modules are not allowed to import Special Client Contexts Modules. Special Client Contexts Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use agnostic conditions": "In this context, Special Server Functions Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Components and/or Logics aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use agnostic strategies": "In this context, Special Server Functions Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use client contexts": {
        readonly "use server logics": "In this context, Special Client Contexts Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics should never leak to the client.";
        readonly "use server components": "In this context, Special Client Contexts Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components may only pass through Special Client Contexts Components via the `children` prop within Lineal Server Components Modules.";
        readonly "use agnostic strategies": "In this context, Special Client Contexts Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic conditions": {
        readonly "use server functions": "In this context, Special Agnostic Conditions Modules are not allowed to import Special Server Functions Modules. Special Server Functions do not have one-to-one behavioral equivalents for the client that would satisfy Special Agnostic Conditions Modules.";
        readonly "use agnostic conditions": "In this context, Special Agnostic Conditions Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Special Agnostic Conditions Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic strategies": {
        readonly "use agnostic conditions": "In this context, Special Agnostic Strategies Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Special Agnostic Strategies Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_COMMENTEDMODULES */
export declare const commentedDirectives_commentedModules: {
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
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_LONGNAMES */
export declare const commentedDirectives_longNames: {
    readonly "use server logics": "Prime Server Logics";
    readonly "use client logics": "Prime Client Logics";
    readonly "use agnostic logics": "Prime Agnostic Logics";
    readonly "use server components": "Lineal Server Components";
    readonly "use client components": "Lineal Client Components";
    readonly "use agnostic components": "Lineal Agnostic Components";
    readonly "use server functions": "Special Server Functions";
    readonly "use client contexts": "Special Client Contexts";
    readonly "use agnostic conditions": "Special Agnostic Conditions";
    readonly "use agnostic strategies": "Special Agnostic Strategies";
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_RATIONALES */
export declare const commentedDirectives_rationales: {
    readonly "use server logics": {
        readonly "use server logics": "Prime Server Logics can compose with one another.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the server just like they can on the client.";
        readonly "use server components": "Lineal Server Components are OK to be composed with Prime Server Logics as long as the importing Prime Server Logics Module, by convention, does not export React components.";
        readonly "use agnostic components": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
        readonly "use server functions": "Special Server Functions, being able to import one another, can do so via Prime Server Logics, despite how superfluous this method may seem at first glance.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
        readonly "use client logics": "In this context, Prime Server Logics Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics should never leak to the server.";
        readonly "use client components": "In this context, Prime Server Logics Modules are not allowed to import Lineal Client Components Modules. Lineal Client Components cannot be tinkered with on the server.";
        readonly "use client contexts": "In this context, Prime Server Logics Modules are not allowed to import Special Client Contexts Modules. Special Client Contexts Components cannot be tinkered with on the server.";
        readonly "use agnostic strategies": "In this context, Prime Server Logics Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use client logics": {
        readonly "use client logics": "Prime Client Logics can compose with one another.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the client just like they can on the server.";
        readonly "use client components": "Lineal Client Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.";
        readonly "use agnostic components": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
        readonly "use server functions": "Special Server Functions can technically be assigned to Lineal Client Components being tinkered with within Prime Client Logics Modules.";
        readonly "use client contexts": "Special Client Contexts Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
        readonly "use server logics": "In this context, Prime Client Logics Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics should never leak to the client.";
        readonly "use server components": "In this context, Prime Client Logics Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components cannot be tinkered with on the client.";
        readonly "use agnostic strategies": "In this context, Prime Client Logics Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic logics": {
        readonly "use agnostic logics": "Prime Agnostic Logics can compose with one another.";
        readonly "use agnostic components": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
        readonly "use server logics": "In this context, Prime Agnostic Logics Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics cannot run on both the server and the client.";
        readonly "use client logics": "In this context, Prime Agnostic Logics Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics cannot run on both the client and the server.";
        readonly "use server components": "In this context, Prime Agnostic Logics Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components cannot be tinkered with on both the server and the client.";
        readonly "use client components": "In this context, Prime Agnostic Logics Modules are not allowed to import Lineal Client Components Modules. Lineal Client Components cannot be tinkered with on both the client and the server.";
        readonly "use server functions": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Server Functions Modules. Special Server Functions can be modified on the server and on the client, but their use cases on both environments are not one-to-one compatible, since they're being addressed as functions on the server and as references on the client.";
        readonly "use client contexts": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Client Contexts Modules. Special Client Contexts Components cannot be tinkered with on both the client and the server.";
        readonly "use agnostic conditions": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Prime Agnostic Logics Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use server components": {
        readonly "use server logics": "Prime Server Logics, being from the server, can safely support Lineal Server Components.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the server just like they can on the client.";
        readonly "use server components": "Lineal Server Components can compose with one another.";
        readonly "use client components": "Lineal Client Components can be nested inside Lineal Server Components to create client boundaries.";
        readonly "use agnostic components": "Lineal Agnostic Components can run safely on the server just like they can on the client.";
        readonly "use server functions": "Special Server Functions can be passed to imported Lineal Client Components and imported Special Client Contexts Components within Lineal Server Components Modules, even though Lineal Server Components Modules and Lineal Server Components can make their own Special Server Functions through inline `'use server'` directives.";
        readonly "use client contexts": "Special Client Contexts Components can be nested inside Lineal Server Components to pass through child Lineal Server Components and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
        readonly "use client logics": "In this context, Lineal Server Components Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics should never leak to the server.";
        readonly "use agnostic strategies": "In this context, Lineal Server Components Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use client components": {
        readonly "use client logics": "Prime Client Logics, being from the client, can safely support Lineal Client Components.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the client just like they can on the server.";
        readonly "use client components": "Lineal Client Components can compose with one another.";
        readonly "use agnostic components": "Lineal Agnostic Components can run safely on the client just like they can on the server.";
        readonly "use server functions": "Special Server Functions can be specifically triggered by Lineal Client Components.";
        readonly "use client contexts": "Special Client Contexts Components can effectively become Lineal and render their children only on the client by being the children of Lineal Client Components.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
        readonly "use server logics": "In this context, Lineal Client Components Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics should never leak to the client.";
        readonly "use server components": "In this context, Lineal Client Components Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components cannot be the children of Lineal Client Components.";
        readonly "use agnostic strategies": "In this context, Lineal Client Components Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic components": {
        readonly "use agnostic logics": "Prime Agnostic Logics, being agnostic-environment logic, can safely support Lineal Agnostic Components.";
        readonly "use client components": "Lineal Client Components can be nested inside Lineal Agnostic Components to create client boundaries.";
        readonly "use agnostic components": "Lineal Agnostic Components can compose with one another.";
        readonly "use server functions": "Special Server Functions can be passed to Lineal Client Components and to Special Client Contexts Components as props when such components are also legally imported in Lineal Agnostic Components Modules.";
        readonly "use client contexts": "Special Client Contexts Components can be nested inside Lineal Agnostic Components to pass through child Lineal Server Components when still on the Server Tree, and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
        readonly "use server logics": "In this context, Lineal Agnostic Components Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics cannot run on both the server and the client.";
        readonly "use client logics": "In this context, Lineal Agnostic Components Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics cannot run on both the client and the server.";
        readonly "use server components": "In this context, Lineal Agnostic Components Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components, unlike Lineal Client Components, cannot make silos of their own on the opposing environment (the client in this case), and therefore cannot be executed agnostically from both the server and the client.";
        readonly "use agnostic conditions": "In this context, Lineal Agnostic Components Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Lineal Agnostic Components Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use server functions": {
        readonly "use server logics": "Prime Server Logics, being from the server, can safely support Special Server Functions.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the server just like they can on the client.";
        readonly "use server functions": "Special Server Functions can compose with one another.";
        readonly "use client logics": "In this context, Special Server Functions Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics should never leak to the server.";
        readonly "use server components": "In this context, Special Server Functions Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use client components": "In this context, Special Server Functions Modules are not allowed to import Lineal Client Components Modules. Lineal Client Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use agnostic components": "In this context, Special Server Functions Modules are not allowed to import Lineal Agnostic Components Modules. Lineal Agnostic Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use client contexts": "In this context, Special Server Functions Modules are not allowed to import Special Client Contexts Modules. Special Client Contexts Components aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use agnostic conditions": "In this context, Special Server Functions Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Components and/or Logics aren't allowed because Special Server Functions have no business working with React Components.";
        readonly "use agnostic strategies": "In this context, Special Server Functions Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use client contexts": {
        readonly "use client logics": "Prime Client Logics, being from the client, can safely support Special Client Contexts Components.";
        readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the client just like they can on the server.";
        readonly "use client components": "Lineal Client Components can create client boundaries within Special Client Contexts Components.";
        readonly "use agnostic components": "Lineal Agnostic Components can run safely on the client just like they can on the server.";
        readonly "use server functions": "Special Server Functions can be specifically triggered by Special Client Contexts Components.";
        readonly "use client contexts": "Special Client Contexts Components can compose with one another.";
        readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
        readonly "use server logics": "In this context, Special Client Contexts Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics should never leak to the client.";
        readonly "use server components": "In this context, Special Client Contexts Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components may only pass through Special Client Contexts Components via the `children` prop within Lineal Server Components Modules.";
        readonly "use agnostic strategies": "In this context, Special Client Contexts Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic conditions": {
        readonly "use server logics": "Prime Server Logics are to be paired as server-side logics with client-side logics to form Special Agnostic Conditions Logics. The server-side logic is always the first assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
        readonly "use client logics": "Prime Client Logics are to be paired as client-side logics with server-side logics to form Special Agnostic Conditions Logics. The client-side logic is always the last assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
        readonly "use agnostic logics": "Prime Agnostic Logics can take the place of server-side logics and/or client-side logics to form Special Agnostic Conditions Logics. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
        readonly "use server components": "Lineal Server Components are to be paired as server-side components with client-side components to form Special Agnostic Conditions Components. The server-side component is always the first assigned. The exported component's name should be in PascalCase, like `ReactComponent`.";
        readonly "use client components": "Lineal Client Components are to be paired as client-side components with server-side components to form Special Agnostic Conditions Components. The client-side component is always the last assigned. The exported component's name should be in PascalCase, like `ReactComponent`.";
        readonly "use agnostic components": "Lineal Agnostic Components can take the place of server-side components and/or client-side components to form Special Agnostic Conditions Components. The exported component's name should be in PascalCase, like `ReactComponent`.";
        readonly "use client contexts": "Special Client Contexts Components can be used as client-side arguments for Special Agnostic Conditions Components notably as counterparts to similar pass-through components selected as server-side arguments.";
        readonly "use server functions": "In this context, Special Agnostic Conditions Modules are not allowed to import Special Server Functions Modules. Special Server Functions do not have one-to-one behavioral equivalents for the client that would satisfy Special Agnostic Conditions Modules.";
        readonly "use agnostic conditions": "In this context, Special Agnostic Conditions Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Special Agnostic Conditions Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly "use agnostic strategies": {
        readonly "use server logics": "Prime Server Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use client logics": "Prime Client Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use agnostic logics": "Prime Agnostic Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use server components": "Lineal Server Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use client components": "Lineal Client Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use agnostic components": "Lineal Agnostic Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use server functions": "Special Server Functions Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use client contexts": "Special Client Contexts Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
        readonly "use agnostic conditions": "In this context, Special Agnostic Strategies Modules are not allowed to import Special Agnostic Conditions Modules. Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
        readonly "use agnostic strategies": "In this context, Special Agnostic Strategies Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVES */
export declare const commentedDirectives_reactDirectives: {
    readonly "use server logics": null;
    readonly "use client logics": "use client";
    readonly "use agnostic logics": "use agnostic";
    readonly "use server components": null;
    readonly "use client components": "use client";
    readonly "use agnostic components": "use agnostic";
    readonly "use server functions": "use server";
    readonly "use client contexts": "use client";
    readonly "use agnostic conditions": null;
    readonly "use agnostic strategies": null;
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_SHORTNAMES */
export declare const commentedDirectives_shortNames: {
    readonly "use server logics": "Server Logics";
    readonly "use client logics": "Client Logics";
    readonly "use agnostic logics": "Agnostic Logics";
    readonly "use server components": "Server Components";
    readonly "use client components": "Client Components";
    readonly "use agnostic components": "Agnostic Components";
    readonly "use server functions": "Server Functions";
    readonly "use client contexts": "Client Contexts";
    readonly "use agnostic conditions": "Agnostic Conditions";
    readonly "use agnostic strategies": "Agnostic Strategies";
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSSETS */
export declare const commentedDirectives_tsExtensionsSets: {
    readonly "use server logics": Set<".cts" | ".mts" | ".ts">;
    readonly "use client logics": Set<".cts" | ".mts" | ".ts">;
    readonly "use agnostic logics": Set<".cts" | ".mts" | ".ts">;
    readonly "use server components": Set<".ctsx" | ".mtsx" | ".tsx">;
    readonly "use client components": Set<".ctsx" | ".mtsx" | ".tsx">;
    readonly "use agnostic components": Set<".ctsx" | ".mtsx" | ".tsx">;
    readonly "use server functions": Set<".cts" | ".mts" | ".ts">;
    readonly "use client contexts": Set<".ctsx" | ".mtsx" | ".tsx">;
    readonly "use agnostic conditions": Set<".ctsx" | ".mtsx" | ".tsx">;
    readonly "use agnostic strategies": Set<".ctsx" | ".mtsx" | ".tsx">;
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVESSET */
export declare const commentedDirectivesSet: Set<"use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics">;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#COMMENTEDMODULE */
export declare type CommentedModule = (typeof commentedDirectives_commentedModules)[keyof typeof commentedDirectives_commentedModules];

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA */
export declare const commentVariablesData: {
    readonly libraryKey: "_XTSX_CORE_READONLY";
    readonly libraryVariations: {
        readonly EN: {
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY": "dfa-readonly-plugin";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES": "import-rules-rule";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY": "DFA Readonly's core ESLint plugin, powering the DFA Readonly config through its unique `import-rules-rule` validating cross-environment imports in the Fullstack React Architecture.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY": "The ESLint config that applies Directive-First Architecture (DFA) import rules across your project. Add it to your ESLint flat config's array of configs as an added element through object destructuration `{ ...dfaReadonlyConfig }`, then adapt the destructured object's keys as you see fit. (Exported members `dfaReadonlyPluginName` and `importRulesRuleName` are your friends.)";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE": "The rules are";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES": "Enforces DFA (Directive-First Architecture) import rules based on the importing file's commented directive and on that of the files it imports and/or re-exports.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE": "The messages are";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA": "The commented directive could not pass validation due to an incompatible combination with its TypeScript extension.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA": "The commented directive could not pass validation due to an incompatible combination with its React directive.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA": "The kind of the current module is incompatible with that of the module of the import or re-export highlighted here.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA": "The kind of the current module is dissimilar to that of the module of the re-export highlighted here.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED": "tsExtensionFailedMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED": "reactDirectiveFailedMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT": "blockedImportMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT": "dissimilarExportMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED": "tsExtensionFailedDataId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED": "reactDirectiveFailedDataId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT": "blockedImportDataId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT": "dissimilarExportDataId";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERLOGICS": "use server logics";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTLOGICS": "use client logics";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS": "use agnostic logics";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS": "use server components";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS": "use client components";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS": "use agnostic components";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS": "use server functions";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS": "use client contexts";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS": "use agnostic conditions";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES": "use agnostic strategies";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USESERVER": "use server";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USECLIENT": "use client";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USEAGNOSTIC": "use agnostic";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#DIRECTIVEFIRSTARCHITECTURE": "Directive-First Architecture";
            readonly "_XTSX_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSION": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#REACTDIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#REACTDIRECTIVEWITHNULL": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDMODULE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#MAKESPECIFICVIOLATIONMESSAGE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVESSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_COMMENTEDMODULES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_SHORTNAMES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_LONGNAMES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSSETS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_ALLOWEDIMPORTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_BLOCKEDIMPORTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_RATIONALES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETTSEXTENSIONFROMFILENAME": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETCOMMENTEDDIRECTIVEFROMSOURCECODE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETREACTDIRECTIVEFROMSOURCECODE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVER": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETABSOLUTETSCONFIGPATHS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVERFROMABSOLUTETSCONFIGPATHS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#HANDLEDISSIMILAREXPORT": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULENAME": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGIN": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGINNAME": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSMESSAGES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVESMESSAGES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_DISSIMILAREXPORTSMESSAGES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYCONFIG": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_LOGICS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_LOGICS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_LOGICS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_COMPONENTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_COMPONENTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_COMPONENTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_FUNCTIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_CONTEXTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_CONDITIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_STRATEGIES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#NODIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC": "";
        };
        readonly FR: {
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY": "Le plugin ESLint au cœur de DFA Readonly, alimentant la config DFA Readonly à travers son unique `import-rules-rule` validant les imports inter-environnements sous l'architecture full-stack React.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY": "La config ESLint qui applique les règles d'import de l'Architecture à priorité directive (DFA) à travers votre projet. Ajoutez-la au tableau de configs de votre flat config ESLint en tant qu'élément additionnel en destructurant son object `{ ...dfaReadonlyConfig }`, puis adaptez les clés de l'objet destructuré comme bon vous semble. (Les exports `dfaReadonlyPluginName` et `importRulesRuleName` sont là pour vous aider.)";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE": "Les règles sont";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES": "Applique les règles d'import de l'Architecture à priorité directive en se basant sur la directive commentée du fichier qui importe et sur les directives commentées des fichiers qu'il importe et/ou ré-exporte.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE": "Les messages sont";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA": "La directive commentée n'a pu être validée à cause d'une incompatibilité avec son extension TypeScript.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA": "La directive commentée n'a pu être validée à cause d'une incompatibilité avec sa directive React.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA": "Le genre du module courant est incompatible avec celui du module importé ou re-exporté ici présent.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA": "Le genre du module courant est différent de celui du module re-exporté ici présent.";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY": "dfa-readonly-plugin";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES": "import-rules-rule";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED": "tsExtensionFailedMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED": "reactDirectiveFailedMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT": "blockedImportMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT": "dissimilarExportMessageId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED": "tsExtensionFailedDataId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED": "reactDirectiveFailedDataId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT": "blockedImportDataId";
            readonly "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT": "dissimilarExportDataId";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#DIRECTIVEFIRSTARCHITECTURE": "Architecture à priorité directive";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERLOGICS": "use server logics";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTLOGICS": "use client logics";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS": "use agnostic logics";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS": "use server components";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS": "use client components";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS": "use agnostic components";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS": "use server functions";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS": "use client contexts";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS": "use agnostic conditions";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES": "use agnostic strategies";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USESERVER": "use server";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USECLIENT": "use client";
            readonly "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USEAGNOSTIC": "use agnostic";
            readonly "_XTSX_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSION": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#REACTDIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#REACTDIRECTIVEWITHNULL": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDMODULE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#MAKESPECIFICVIOLATIONMESSAGE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONSSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVESSET": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_COMMENTEDMODULES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_SHORTNAMES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_LONGNAMES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSSETS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_ALLOWEDIMPORTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_BLOCKEDIMPORTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_RATIONALES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETTSEXTENSIONFROMFILENAME": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETCOMMENTEDDIRECTIVEFROMSOURCECODE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETREACTDIRECTIVEFROMSOURCECODE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVER": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#GETABSOLUTETSCONFIGPATHS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVERFROMABSOLUTETSCONFIGPATHS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#HANDLEDISSIMILAREXPORT": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULENAME": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGIN": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGINNAME": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSMESSAGES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVESMESSAGES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_DISSIMILAREXPORTSMESSAGES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYCONFIG": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_LOGICS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_LOGICS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_LOGICS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_COMPONENTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_COMPONENTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_COMPONENTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_FUNCTIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_CONTEXTS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_CONDITIONS": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_STRATEGIES": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#NODIRECTIVE": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT": "";
            readonly "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC": "";
        };
    };
};

/**
 * $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY
 *
 * $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE:
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY/$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES
 *
 * $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE:
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES/$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA
 *
 * @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYCONFIG
 */
export declare const dfaReadonlyConfig: {
    files: ("**/*.cts" | "**/*.ctsx" | "**/*.mts" | "**/*.mtsx" | "**/*.ts" | "**/*.tsx")[];
    ignores: ("**/*.x.cts" | "**/*.x.ctsx" | "**/*.x.mts" | "**/*.x.mtsx" | "**/*.x.ts" | "**/*.x.tsx")[];
    plugins: {
        "dfa-readonly-plugin": {
            rules: {
                "import-rules-rule": ImportRulesRuleType;
            };
        };
    };
    rules: {
        "dfa-readonly-plugin/import-rules-rule": "warn";
    };
    languageOptions: {
        readonly parser: unknown;
        readonly parserOptions: {
            readonly ecmaFeatures: {
                readonly jsx: true;
            };
        };
    };
    linterOptions: {
        readonly noInlineConfig: true;
    };
};

/**
 * $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY
 *
 * $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE:
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES
 *
 * @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGIN
 */
export declare const dfaReadonlyPlugin: {
    rules: {
        "import-rules-rule": ImportRulesRuleType;
    };
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGINNAME */
export declare const dfaReadonlyPluginName: "dfa-readonly-plugin";

declare const dissimilarExportMessageId: "dissimilarExportMessageId";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETABSOLUTETSCONFIGPATHS */
export declare const getAbsoluteTsConfigPaths: (tsconfigResults: TsconfigResults) => Record<string, string[]>;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETCOMMENTEDDIRECTIVEFROMSOURCECODE */
export declare const getCommentedDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics" | null;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETREACTDIRECTIVEFROMSOURCECODE */
export declare const getReactDirectiveFromSourceCode: (sourceCode: SourceCode) => "use agnostic" | "use client" | "use server" | null;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#GETTSEXTENSIONFROMFILENAME */
export declare const getTsExtensionFromFilename: (filename: string) => {
    readonly success: false;
} | {
    readonly success: true;
    readonly tsExtension: TsExtension_2;
};

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#HANDLEDISSIMILAREXPORT */
export declare const handleDissimilarExport: (importingFileCommentedDirective: CommentedDirective_3, importedFileCommentedDirective: CommentedDirective_3, report: ImportRulesReport, loc: SourceLocation) => {
    readonly success: false;
} | {
    readonly success: true;
};

declare type ImportRulesDescription = typeof importRulesDescription;

declare const importRulesDescription: "Enforces DFA (Directive-First Architecture) import rules based on the importing file's commented directive and on that of the files it imports and/or re-exports.";

declare type ImportRulesMessageId = typeof tsExtensionFailedMessageId | typeof reactDirectiveFailedMessageId | typeof blockedImportMessageId | typeof dissimilarExportMessageId;

declare type ImportRulesOptions = [];

declare type ImportRulesReport = ImportRulesReport_2;

declare type ImportRulesReport_2 = (descriptor: ReportDescriptor<ImportRulesMessageId>) => void;

declare type ImportRulesRule = ImportRulesRuleType;

/**
 * $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES
 *
 * $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE:
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA
 * - `$COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT`: $COMMENT#_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA
 *
 * @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULE
 */
export declare const importRulesRule: ImportRulesRule;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULENAME */
export declare const importRulesRuleName: "import-rules-rule";

declare type ImportRulesRuleType = RuleModule<ImportRulesMessageId, ImportRulesOptions, ImportRulesDescription>;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONS */
export declare const jsExtensions: readonly [".js", ".mjs", ".cjs", ".jsx", ".mjsx", ".cjsx"];

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONSSET */
export declare const jsExtensionsSet: Set<".cjs" | ".cjsx" | ".js" | ".jsx" | ".mjs" | ".mjsx">;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVER */
export declare const makeResolver: (tsconfigResults: TsconfigResults) => ResolverFactory;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVERFROMABSOLUTETSCONFIGPATHS */
export declare const makeResolverFromAbsoluteTsConfigPaths: (absoluteTsConfigPaths: Record<string, string[]>) => ResolverFactory;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#MAKESPECIFICVIOLATIONMESSAGE */
export declare const makeSpecificViolationMessage: <T extends CommentedDirective_2, U extends CommentedDirective_2, V extends string>(importingFileCommentedDirective: T, importedFileCommentedDirective: U, cannotMessage: V) => `In this context, ${{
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

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#NODIRECTIVE */
export declare const noDirective: null;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#REACTDIRECTIVE */
export declare type ReactDirective = (typeof reactDirectives)[number];

declare const reactDirectiveFailedMessageId: "reactDirectiveFailedMessageId";

declare const reactDirectives: readonly ["use server", "use client", "use agnostic"];

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#REACTDIRECTIVEWITHNULL */
export declare type ReactDirectiveWithNull = ReactDirective | null;

declare type ReportDescriptor<T extends string = string> = TSESLint.ReportDescriptor<RuleMessageIds<T>>;

declare type RuleDocs<T extends string = string> = {
    description: T;
};

declare type RuleMessageIds<T extends string = string> = T;

declare type RuleModule<T extends string = string, U extends unknown[] = [], V extends string = string> = TSESLint.RuleModule<RuleMessageIds<T>, RuleOptions<U>, RuleDocs<V>>;

declare type RuleOptions<T extends unknown[] = []> = T;

declare type SourceCode = SourceCode_2;

declare type SourceLocation = SourceLocation_2;

declare type SourceLocation_2 = TSESTree.SourceLocation;

declare type TsconfigResults = TsconfigResults_2;

declare type TsconfigResults_2 = NonNullable<ReturnType<typeof getTsconfig>>;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#TSEXTENSION */
export declare type TsExtension = (typeof tsExtensions)[number];

declare type TsExtension_2 = TsExtension;

declare const tsExtensionFailedMessageId: "tsExtensionFailedMessageId";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONS */
export declare const tsExtensions: readonly [".ts", ".mts", ".cts", ".tsx", ".mtsx", ".ctsx"];

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONSSET */
export declare const tsExtensionsSet: Set<".cts" | ".ctsx" | ".mts" | ".mtsx" | ".ts" | ".tsx">;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONS */
export declare const tsOriginalExtensions: readonly [".ts", ".mts", ".cts"];

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONSSET */
export declare const tsOriginalExtensionsSet: Set<".cts" | ".mts" | ".ts">;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONS */
export declare const tsReactExtensions: readonly [".tsx", ".mtsx", ".ctsx"];

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONSSET */
export declare const tsReactExtensionsSet: Set<".ctsx" | ".mtsx" | ".tsx">;

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC */
export declare const USE_AGNOSTIC: "use agnostic";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_COMPONENTS */
export declare const USE_AGNOSTIC_COMPONENTS: "use agnostic components";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_CONDITIONS */
export declare const USE_AGNOSTIC_CONDITIONS: "use agnostic conditions";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_LOGICS */
export declare const USE_AGNOSTIC_LOGICS: "use agnostic logics";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_STRATEGIES */
export declare const USE_AGNOSTIC_STRATEGIES: "use agnostic strategies";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT */
export declare const USE_CLIENT: "use client";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_COMPONENTS */
export declare const USE_CLIENT_COMPONENTS: "use client components";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_CONTEXTS */
export declare const USE_CLIENT_CONTEXTS: "use client contexts";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_LOGICS */
export declare const USE_CLIENT_LOGICS: "use client logics";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER */
export declare const USE_SERVER: "use server";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_COMPONENTS */
export declare const USE_SERVER_COMPONENTS: "use server components";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_FUNCTIONS */
export declare const USE_SERVER_FUNCTIONS: "use server functions";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_LOGICS */
export declare const USE_SERVER_LOGICS: "use server logics";

/** @public $COMMENT#_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVE */
export declare const validateCommentedDirective: (commentedDirective: CommentedDirective_3, sourceCode: SourceCode, tsExtension: TsExtension_2, report: ImportRulesReport, loc: SourceLocation) => {
    readonly success: false;
} | {
    readonly success: true;
    readonly commentedDirective: "use agnostic components" | "use agnostic conditions" | "use agnostic logics" | "use agnostic strategies" | "use client components" | "use client contexts" | "use client logics" | "use server components" | "use server functions" | "use server logics";
    readonly reactDirective: "use agnostic" | "use client" | "use server" | null;
};

export { }
