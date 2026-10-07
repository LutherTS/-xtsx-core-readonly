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
