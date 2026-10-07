export declare const serverComponentsCanServerLogics: "Prime Server Logics, being from the server, can safely support Lineal Server Components.";
export declare const serverComponentsCanAgnosticLogics: "Prime Agnostic Logics can run safely on the server just like they can on the client.";
export declare const serverComponentsCanServerComponents: "Lineal Server Components can compose with one another.";
export declare const serverComponentsCanClientComponents: "Lineal Client Components can be nested inside Lineal Server Components to create client boundaries.";
export declare const serverComponentsCanAgnosticComponents: "Lineal Agnostic Components can run safely on the server just like they can on the client.";
export declare const serverComponentsCanServerFunctions: "Special Server Functions can be passed to imported Lineal Client Components and imported Special Client Contexts Components within Lineal Server Components Modules, even though Lineal Server Components Modules and Lineal Server Components can make their own Special Server Functions through inline `'use server'` directives.";
export declare const serverComponentsCanClientContexts: "Special Client Contexts Components can be nested inside Lineal Server Components to pass through child Lineal Server Components and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
export declare const serverComponentsCanAgnosticConditions: "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
export declare const serverComponentsValidImports_validRationales: {
    readonly "use server logics": "Prime Server Logics, being from the server, can safely support Lineal Server Components.";
    readonly "use agnostic logics": "Prime Agnostic Logics can run safely on the server just like they can on the client.";
    readonly "use server components": "Lineal Server Components can compose with one another.";
    readonly "use client components": "Lineal Client Components can be nested inside Lineal Server Components to create client boundaries.";
    readonly "use agnostic components": "Lineal Agnostic Components can run safely on the server just like they can on the client.";
    readonly "use server functions": "Special Server Functions can be passed to imported Lineal Client Components and imported Special Client Contexts Components within Lineal Server Components Modules, even though Lineal Server Components Modules and Lineal Server Components can make their own Special Server Functions through inline `'use server'` directives.";
    readonly "use client contexts": "Special Client Contexts Components can be nested inside Lineal Server Components to pass through child Lineal Server Components and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
    readonly "use agnostic conditions": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
};
export declare const serverComponentsCannotClientLogics: "Prime Client Logics should never leak to the server.";
export declare const serverComponentsCannotAgnosticStrategies: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
export declare const serverComponentsInvalidImports_invalidRationales: {
    readonly "use client logics": "In this context, Lineal Server Components Modules are not allowed to import Prime Client Logics Modules. Prime Client Logics should never leak to the server.";
    readonly "use agnostic strategies": "In this context, Lineal Server Components Modules are not allowed to import Special Agnostic Strategies Modules. Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
};
export declare const serverComponentsImports_rationales: {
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
