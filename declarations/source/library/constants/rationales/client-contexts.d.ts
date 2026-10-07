export declare const clientContextsCanClientLogics: "Prime Client Logics, being from the client, can safely support Special Client Contexts Components.";
export declare const clientContextsCanAgnosticLogics: "Prime Agnostic Logics can run safely on the client just like they can on the server.";
export declare const clientContextsCanClientComponents: "Lineal Client Components can create client boundaries within Special Client Contexts Components.";
export declare const clientContextsCanAgnosticComponents: "Lineal Agnostic Components can run safely on the client just like they can on the server.";
export declare const clientContextsCanServerFunctions: "Special Server Functions can be specifically triggered by Special Client Contexts Components.";
export declare const clientContextsCanClientContexts: "Special Client Contexts Components can compose with one another.";
export declare const clientContextsCanAgnosticConditions: "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
export declare const clientContextsValidImports_validRationales: {
    readonly "use client logics": "Prime Client Logics, being from the client, can safely support Special Client Contexts Components.";
    readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the client just like they can on the server.";
    readonly "use client components": "Lineal Client Components can create client boundaries within Special Client Contexts Components.";
    readonly "use agnostic components": "Lineal Agnostic Components can run safely on the client just like they can on the server.";
    readonly "use server functions": "Special Server Functions can be specifically triggered by Special Client Contexts Components.";
    readonly "use client contexts": "Special Client Contexts Components can compose with one another.";
    readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
};
export declare const clientContextsCannotServerLogics: "Prime Server Logics should never leak to the client.";
export declare const clientContextsCannotServerComponents: "Lineal Server Components may only pass through Special Client Contexts Components via the `children` prop within Lineal Server Components Modules.";
export declare const clientContextsCannotAgnosticStrategies: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
export declare const clientContextsInvalidImports_invalidRationales: {
    readonly "use server logics": "In this context, Special Client Contexts Modules are not allowed to import Prime Server Logics Modules. Prime Server Logics should never leak to the client.";
    readonly "use server components": "In this context, Special Client Contexts Modules are not allowed to import Lineal Server Components Modules. Lineal Server Components may only pass through Special Client Contexts Components via the `children` prop within Lineal Server Components Modules.";
    readonly "use agnostic strategies": "In this context, Special Client Contexts Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
};
export declare const clientContextsImports_rationales: {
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
