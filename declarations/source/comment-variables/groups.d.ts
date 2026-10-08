export declare const groupCommentedDirectives: {
    readonly useServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USESERVERLOGICS";
        readonly value: "use server logics";
    };
    readonly useClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USECLIENTLOGICS";
        readonly value: "use client logics";
    };
    readonly useAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS";
        readonly value: "use agnostic logics";
    };
    readonly useServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS";
        readonly value: "use server components";
    };
    readonly useClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS";
        readonly value: "use client components";
    };
    readonly useAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS";
        readonly value: "use agnostic components";
    };
    readonly useServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS";
        readonly value: "use server functions";
    };
    readonly useClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS";
        readonly value: "use client contexts";
    };
    readonly useAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS";
        readonly value: "use agnostic conditions";
    };
    readonly useAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES";
        readonly value: "use agnostic strategies";
    };
};
export declare const groupReactDirectives: {
    readonly useServer: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVES#USESERVER";
        readonly value: "use server";
    };
    readonly useClient: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVES#USECLIENT";
        readonly value: "use client";
    };
    readonly useAgnostic: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVES#USEAGNOSTIC";
        readonly value: "use agnostic";
    };
};
export declare const modules: {
    readonly useServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USESERVERLOGICS";
        readonly value: "Prime Server Logics Module";
    };
    readonly useClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USECLIENTLOGICS";
        readonly value: "Prime Client Logics Module";
    };
    readonly useAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics Module";
    };
    readonly useServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USESERVERCOMPONENTS";
        readonly value: "Lineal Server Components Module";
    };
    readonly useClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USECLIENTCOMPONENTS";
        readonly value: "Lineal Client Components Module";
    };
    readonly useAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components Module";
    };
    readonly useServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USESERVERFUNCTIONS";
        readonly value: "Special Server Functions Module";
    };
    readonly useClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USECLIENTCONTEXTS";
        readonly value: "Special Client Contexts Module";
    };
    readonly useAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Module";
    };
    readonly useAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Module";
    };
};
export declare const rationales: {
    readonly serverLogicsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSSERVERLOGICS";
        readonly value: "Prime Server Logics can compose with one another.";
    };
    readonly serverLogicsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSCLIENTLOGICS";
        readonly value: "Prime Client Logics should never leak to the server.";
    };
    readonly serverLogicsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can run safely on the server just like they can on the client.";
    };
    readonly serverLogicsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components are OK to be composed with Prime Server Logics as long as the importing Prime Server Logics Module, by convention, does not export React components.";
    };
    readonly serverLogicsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components cannot be tinkered with on the server.";
    };
    readonly serverLogicsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
    };
    readonly serverLogicsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSSERVERFUNCTIONS";
        readonly value: "Special Server Functions, being able to import one another, can do so via Prime Server Logics, despite how superfluous this method may seem at first glance.";
    };
    readonly serverLogicsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components cannot be tinkered with on the server.";
    };
    readonly serverLogicsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
    };
    readonly serverLogicsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly clientLogicsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSSERVERLOGICS";
        readonly value: "Prime Server Logics should never leak to the client.";
    };
    readonly clientLogicsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSCLIENTLOGICS";
        readonly value: "Prime Client Logics can compose with one another.";
    };
    readonly clientLogicsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can run safely on the client just like they can on the server.";
    };
    readonly clientLogicsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components cannot be tinkered with on the client.";
    };
    readonly clientLogicsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.";
    };
    readonly clientLogicsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
    };
    readonly clientLogicsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSSERVERFUNCTIONS";
        readonly value: "Special Server Functions can technically be assigned to Lineal Client Components being tinkered with within Prime Client Logics Modules.";
    };
    readonly clientLogicsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.";
    };
    readonly clientLogicsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
    };
    readonly clientLogicsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly agnosticLogicsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSSERVERLOGICS";
        readonly value: "Prime Server Logics cannot run on both the server and the client.";
    };
    readonly agnosticLogicsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSCLIENTLOGICS";
        readonly value: "Prime Client Logics cannot run on both the client and the server.";
    };
    readonly agnosticLogicsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can compose with one another.";
    };
    readonly agnosticLogicsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components cannot be tinkered with on both the server and the client.";
    };
    readonly agnosticLogicsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components cannot be tinkered with on both the client and the server.";
    };
    readonly agnosticLogicsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
    };
    readonly agnosticLogicsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSSERVERFUNCTIONS";
        readonly value: "Special Server Functions can be modified on the server and on the client, but their use cases on both environments are not one-to-one compatible, since they're being addressed as functions on the server and as references on the client.";
    };
    readonly agnosticLogicsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components cannot be tinkered with on both the client and the server.";
    };
    readonly agnosticLogicsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
    };
    readonly agnosticLogicsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly serverComponentsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSSERVERLOGICS";
        readonly value: "Prime Server Logics, being from the server, can safely support Lineal Server Components.";
    };
    readonly serverComponentsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSCLIENTLOGICS";
        readonly value: "Prime Client Logics should never leak to the server.";
    };
    readonly serverComponentsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can run safely on the server just like they can on the client.";
    };
    readonly serverComponentsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components can compose with one another.";
    };
    readonly serverComponentsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components can be nested inside Lineal Server Components to create client boundaries.";
    };
    readonly serverComponentsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components can run safely on the server just like they can on the client.";
    };
    readonly serverComponentsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSSERVERFUNCTIONS";
        readonly value: "Special Server Functions can be passed to imported Lineal Client Components and imported Special Client Contexts Components within Lineal Server Components Modules, even though Lineal Server Components Modules and Lineal Server Components can make their own Special Server Functions through inline `'use server'` directives.";
    };
    readonly serverComponentsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components can be nested inside Lineal Server Components to pass through child Lineal Server Components and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
    };
    readonly serverComponentsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.";
    };
    readonly serverComponentsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly clientComponentsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSSERVERLOGICS";
        readonly value: "Prime Server Logics should never leak to the client.";
    };
    readonly clientComponentsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSCLIENTLOGICS";
        readonly value: "Prime Client Logics, being from the client, can safely support Lineal Client Components.";
    };
    readonly clientComponentsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can run safely on the client just like they can on the server.";
    };
    readonly clientComponentsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components cannot be the children of Lineal Client Components.";
    };
    readonly clientComponentsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components can compose with one another.";
    };
    readonly clientComponentsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components can run safely on the client just like they can on the server.";
    };
    readonly clientComponentsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSSERVERFUNCTIONS";
        readonly value: "Special Server Functions can be specifically triggered by Lineal Client Components.";
    };
    readonly clientComponentsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components can effectively become Lineal and render their children only on the client by being the children of Lineal Client Components.";
    };
    readonly clientComponentsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
    };
    readonly clientComponentsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly agnosticComponentsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSSERVERLOGICS";
        readonly value: "Prime Server Logics cannot run on both the server and the client.";
    };
    readonly agnosticComponentsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSCLIENTLOGICS";
        readonly value: "Prime Client Logics cannot run on both the client and the server.";
    };
    readonly agnosticComponentsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics, being agnostic-environment logic, can safely support Lineal Agnostic Components.";
    };
    readonly agnosticComponentsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components, unlike Lineal Client Components, cannot make silos of their own on the opposing environment (the client in this case), and therefore cannot be executed agnostically from both the server and the client.";
    };
    readonly agnosticComponentsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components can be nested inside Lineal Agnostic Components to create client boundaries.";
    };
    readonly agnosticComponentsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components can compose with one another.";
    };
    readonly agnosticComponentsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSSERVERFUNCTIONS";
        readonly value: "Special Server Functions can be passed to Lineal Client Components and to Special Client Contexts Components as props when such components are also legally imported in Lineal Agnostic Components Modules.";
    };
    readonly agnosticComponentsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components can be nested inside Lineal Agnostic Components to pass through child Lineal Server Components when still on the Server Tree, and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.";
    };
    readonly agnosticComponentsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
    };
    readonly agnosticComponentsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly serverFunctionsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSSERVERLOGICS";
        readonly value: "Prime Server Logics, being from the server, can safely support Special Server Functions.";
    };
    readonly serverFunctionsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSCLIENTLOGICS";
        readonly value: "Prime Client Logics should never leak to the server.";
    };
    readonly serverFunctionsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can run safely on the server just like they can on the client.";
    };
    readonly serverFunctionsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components aren't allowed because Special Server Functions have no business working with React Components.";
    };
    readonly serverFunctionsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components aren't allowed because Special Server Functions have no business working with React Components.";
    };
    readonly serverFunctionsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components aren't allowed because Special Server Functions have no business working with React Components.";
    };
    readonly serverFunctionsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSSERVERFUNCTIONS";
        readonly value: "Special Server Functions can compose with one another.";
    };
    readonly serverFunctionsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components aren't allowed because Special Server Functions have no business working with React Components.";
    };
    readonly serverFunctionsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Components and/or Logics aren't allowed because Special Server Functions have no business working with React Components.";
    };
    readonly serverFunctionsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly clientContextsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSSERVERLOGICS";
        readonly value: "Prime Server Logics should never leak to the client.";
    };
    readonly clientContextsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSCLIENTLOGICS";
        readonly value: "Prime Client Logics, being from the client, can safely support Special Client Contexts Components.";
    };
    readonly clientContextsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can run safely on the client just like they can on the server.";
    };
    readonly clientContextsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components may only pass through Special Client Contexts Components via the `children` prop within Lineal Server Components Modules.";
    };
    readonly clientContextsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components can create client boundaries within Special Client Contexts Components.";
    };
    readonly clientContextsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components can run safely on the client just like they can on the server.";
    };
    readonly clientContextsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSSERVERFUNCTIONS";
        readonly value: "Special Server Functions can be specifically triggered by Special Client Contexts Components.";
    };
    readonly clientContextsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components can compose with one another.";
    };
    readonly clientContextsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.";
    };
    readonly clientContextsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly agnosticConditionsServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSSERVERLOGICS";
        readonly value: "Prime Server Logics are to be paired as server-side logics with client-side logics to form Special Agnostic Conditions Logics. The server-side logic is always the first assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
    };
    readonly agnosticConditionsClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSCLIENTLOGICS";
        readonly value: "Prime Client Logics are to be paired as client-side logics with server-side logics to form Special Agnostic Conditions Logics. The client-side logic is always the last assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
    };
    readonly agnosticConditionsAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics can take the place of server-side logics and/or client-side logics to form Special Agnostic Conditions Logics. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
    };
    readonly agnosticConditionsServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSSERVERCOMPONENTS";
        readonly value: "Lineal Server Components are to be paired as server-side components with client-side components to form Special Agnostic Conditions Components. The server-side component is always the first assigned. The exported component's name should be in PascalCase, like `ReactComponent`.";
    };
    readonly agnosticConditionsClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components are to be paired as client-side components with server-side components to form Special Agnostic Conditions Components. The client-side component is always the last assigned. The exported component's name should be in PascalCase, like `ReactComponent`.";
    };
    readonly agnosticConditionsAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components can take the place of server-side components and/or client-side components to form Special Agnostic Conditions Components. The exported component's name should be in PascalCase, like `ReactComponent`.";
    };
    readonly agnosticConditionsServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSSERVERFUNCTIONS";
        readonly value: "Special Server Functions do not have one-to-one behavioral equivalents for the client that would satisfy Special Agnostic Conditions Modules.";
    };
    readonly agnosticConditionsClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Components can be used as client-side arguments for Special Agnostic Conditions Components notably as counterparts to similar pass-through components selected as server-side arguments.";
    };
    readonly agnosticConditionsAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
    };
    readonly agnosticConditionsAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
    readonly agnosticStrategiesServerLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESSERVERLOGICS";
        readonly value: "Prime Server Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesClientLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESCLIENTLOGICS";
        readonly value: "Prime Client Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesAgnosticLogics: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICLOGICS";
        readonly value: "Prime Agnostic Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesServerComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESSERVERCOMPONENTS";
        readonly value: "Lineal Server Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesClientComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESCLIENTCOMPONENTS";
        readonly value: "Lineal Client Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesAgnosticComponents: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICCOMPONENTS";
        readonly value: "Lineal Agnostic Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesServerFunctions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESSERVERFUNCTIONS";
        readonly value: "Special Server Functions Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesClientContexts: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESCLIENTCONTEXTS";
        readonly value: "Special Client Contexts Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.";
    };
    readonly agnosticStrategiesAgnosticConditions: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICCONDITIONS";
        readonly value: "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
    };
    readonly agnosticStrategiesAgnosticStrategies: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICSTRATEGIES";
        readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
    };
};
