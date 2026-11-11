export declare const resolvedConfigData: {
    readonly en: {
        readonly tsDoc: {
            readonly src: {
                readonly eslint: {
                    readonly public: {
                        readonly consts: {
                            readonly names: {
                                readonly plugins: {
                                    readonly dfaReadonly: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY";
                                        readonly value: "dfa-readonly-plugin";
                                    };
                                };
                                readonly rules: {
                                    readonly importRules: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES";
                                        readonly value: "import-rules-rule";
                                    };
                                };
                            };
                            readonly descriptions: {
                                readonly plugins: {
                                    readonly dfaReadonly: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY";
                                        readonly value: "DFA Readonly's core ESLint plugin, powering the DFA Readonly config through its unique `import-rules-rule` validating cross-environment imports in the Fullstack React Architecture.";
                                    };
                                };
                                readonly configs: {
                                    readonly dfaReadonly: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY";
                                        readonly value: "The ESLint config that applies Directive-First Architecture (DFA) import rules across your project. Add it to your ESLint flat config's array of configs as an added element through object destructuration `{ ...dfaReadonlyConfig }`, then adapt the destructured object's keys as you see fit. (Exported members `dfaReadonlyPluginName` and `importRulesRuleName` are your friends.)";
                                    };
                                };
                                readonly _theRulesAre: {
                                    readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE";
                                    readonly value: "The rules are";
                                };
                                readonly rules: {
                                    readonly importRules: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES";
                                        readonly value: "Enforces DFA (Directive-First Architecture) import rules based on the importing file's commented directive and on that of the files it imports and/or re-exports.";
                                    };
                                };
                                readonly _theMessagesAre: {
                                    readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE";
                                    readonly value: "The messages are";
                                };
                                readonly messages: {
                                    readonly tsExtensionFailedA: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA";
                                        readonly value: "The commented directive could not pass validation due to an incompatible combination with its TypeScript extension.";
                                    };
                                    readonly reactDirectiveFailedA: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA";
                                        readonly value: "The commented directive could not pass validation due to an incompatible combination with its React directive.";
                                    };
                                    readonly blockedImportA: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA";
                                        readonly value: "The kind of the current module is incompatible with that of the module of the import or re-export highlighted here.";
                                    };
                                    readonly dissimilarExportA: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA";
                                        readonly value: "The kind of the current module is dissimilar to that of the module of the re-export highlighted here.";
                                    };
                                };
                            };
                            readonly ids: {
                                readonly messages: {
                                    readonly tsExtensionFailed: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED";
                                        readonly value: "tsExtensionFailedMessageId";
                                    };
                                    readonly reactDirectiveFailed: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED";
                                        readonly value: "reactDirectiveFailedMessageId";
                                    };
                                    readonly blockedImport: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT";
                                        readonly value: "blockedImportMessageId";
                                    };
                                    readonly dissimilarExport: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT";
                                        readonly value: "dissimilarExportMessageId";
                                    };
                                };
                                readonly data: {
                                    readonly tsExtensionFailed: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED";
                                        readonly value: "tsExtensionFailedDataId";
                                    };
                                    readonly reactDirectiveFailed: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED";
                                        readonly value: "reactDirectiveFailedDataId";
                                    };
                                    readonly blockedImport: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT";
                                        readonly value: "blockedImportDataId";
                                    };
                                    readonly dissimilarExport: {
                                        readonly key: "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT";
                                        readonly value: "dissimilarExportDataId";
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly templateFunctions: {
            readonly dissimilarExport: {
                readonly serverLogicsClientLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSCLIENTLOGICS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsAgnosticLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICLOGICS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsServerComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSSERVERCOMPONENTS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsClientComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSCLIENTCOMPONENTS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsAgnosticComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICCOMPONENTS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsServerFunctions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSSERVERFUNCTIONS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsClientContexts: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSCLIENTCONTEXTS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverLogicsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsServerLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSSERVERLOGICS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsAgnosticLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICLOGICS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsServerComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSSERVERCOMPONENTS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsClientComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSCLIENTCOMPONENTS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsAgnosticComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICCOMPONENTS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsServerFunctions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSSERVERFUNCTIONS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsClientContexts: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSCLIENTCONTEXTS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly clientLogicsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsServerLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERLOGICS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsClientLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTLOGICS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsServerComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERCOMPONENTS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsClientComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTCOMPONENTS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsAgnosticComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICCOMPONENTS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsServerFunctions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERFUNCTIONS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsClientContexts: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTCONTEXTS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticLogicsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use agnostic logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsServerLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSSERVERLOGICS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsClientLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTLOGICS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsAgnosticLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICLOGICS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsClientComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTCOMPONENTS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsAgnosticComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICCOMPONENTS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsServerFunctions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSSERVERFUNCTIONS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsClientContexts: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTCONTEXTS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use server components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverComponentsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use server components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsServerLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERLOGICS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsClientLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSCLIENTLOGICS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsAgnosticLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICLOGICS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsServerComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERCOMPONENTS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsAgnosticComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICCOMPONENTS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsServerFunctions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERFUNCTIONS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsClientContexts: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSCLIENTCONTEXTS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use client components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly clientComponentsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use client components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsServerLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERLOGICS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsClientLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTLOGICS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsAgnosticLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICLOGICS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsServerComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERCOMPONENTS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsClientComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTCOMPONENTS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsServerFunctions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERFUNCTIONS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsClientContexts: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTCONTEXTS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly agnosticComponentsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use agnostic components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsServerLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSSERVERLOGICS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsClientLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTLOGICS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsAgnosticLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICLOGICS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsServerComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSSERVERCOMPONENTS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsClientComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTCOMPONENTS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsAgnosticComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICCOMPONENTS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsClientContexts: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTCONTEXTS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly serverFunctionsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use server functions'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsServerLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERLOGICS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsClientLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSCLIENTLOGICS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsAgnosticLogics: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICLOGICS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsServerComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERCOMPONENTS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsClientComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSCLIENTCOMPONENTS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsAgnosticComponents: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICCOMPONENTS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsServerFunctions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERFUNCTIONS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use server functions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsAgnosticConditions: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICCONDITIONS";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
                readonly clientContextsAgnosticStrategies: {
                    readonly key: "EN#TEMPLATEFUNCTIONS#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICSTRATEGIES";
                    readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                };
            };
        };
        readonly composedVariablesExclusives: {
            readonly words: {
                readonly use: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#USE";
                    readonly value: "use";
                };
                readonly server: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#SERVER";
                    readonly value: "server";
                };
                readonly client: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#CLIENT";
                    readonly value: "client";
                };
                readonly agnostic: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#AGNOSTIC";
                    readonly value: "agnostic";
                };
                readonly logics: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#LOGICS";
                    readonly value: "logics";
                };
                readonly components: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#COMPONENTS";
                    readonly value: "components";
                };
                readonly _Prime: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_PRIME";
                    readonly value: "Prime";
                };
                readonly _Lineal: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_LINEAL";
                    readonly value: "Lineal";
                };
                readonly _Special: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_SPECIAL";
                    readonly value: "Special";
                };
                readonly _Server: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_SERVER";
                    readonly value: "Server";
                };
                readonly _Client: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_CLIENT";
                    readonly value: "Client";
                };
                readonly _Agnostic: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_AGNOSTIC";
                    readonly value: "Agnostic";
                };
                readonly _Logics: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_LOGICS";
                    readonly value: "Logics";
                };
                readonly _Components: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_COMPONENTS";
                    readonly value: "Components";
                };
                readonly _Dynamics: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_DYNAMICS";
                    readonly value: "Dynamics";
                };
                readonly _Module: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_MODULE";
                    readonly value: "Module";
                };
                readonly _Concrete: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_CONCRETE";
                    readonly value: "Concrete";
                };
                readonly _Abstract: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_ABSTRACT";
                    readonly value: "Abstract";
                };
                readonly _Environment: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_ENVIRONMENT";
                    readonly value: "Environment";
                };
            };
            readonly phrases: {
                readonly serverLogicsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERLOGICSSHORTNAME";
                    readonly value: "Server Logics";
                };
                readonly clientLogicsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTLOGICSSHORTNAME";
                    readonly value: "Client Logics";
                };
                readonly agnosticLogicsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICLOGICSSHORTNAME";
                    readonly value: "Agnostic Logics";
                };
                readonly serverComponentsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERCOMPONENTSSHORTNAME";
                    readonly value: "Server Components";
                };
                readonly clientComponentsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCOMPONENTSSHORTNAME";
                    readonly value: "Client Components";
                };
                readonly agnosticComponentsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCOMPONENTSSHORTNAME";
                    readonly value: "Agnostic Components";
                };
                readonly serverFunctionsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERFUNCTIONSSHORTNAME";
                    readonly value: "Server Functions";
                };
                readonly clientContextsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCONTEXTSSHORTNAME";
                    readonly value: "Client Contexts";
                };
                readonly agnosticConditionsShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCONDITIONSSHORTNAME";
                    readonly value: "Agnostic Conditions";
                };
                readonly agnosticStrategiesShortName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICSTRATEGIESSHORTNAME";
                    readonly value: "Agnostic Strategies";
                };
                readonly serverLogicsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERLOGICSLONGNAME";
                    readonly value: "Prime Server Logics";
                };
                readonly clientLogicsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTLOGICSLONGNAME";
                    readonly value: "Prime Client Logics";
                };
                readonly agnosticLogicsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICLOGICSLONGNAME";
                    readonly value: "Prime Agnostic Logics";
                };
                readonly serverComponentsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERCOMPONENTSLONGNAME";
                    readonly value: "Lineal Server Components";
                };
                readonly clientComponentsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCOMPONENTSLONGNAME";
                    readonly value: "Lineal Client Components";
                };
                readonly agnosticComponentsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCOMPONENTSLONGNAME";
                    readonly value: "Lineal Agnostic Components";
                };
                readonly serverFunctionsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERFUNCTIONSLONGNAME";
                    readonly value: "Special Server Functions";
                };
                readonly clientContextsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCONTEXTSLONGNAME";
                    readonly value: "Special Client Contexts";
                };
                readonly agnosticConditionsLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCONDITIONSLONGNAME";
                    readonly value: "Special Agnostic Conditions";
                };
                readonly agnosticStrategiesLongName: {
                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICSTRATEGIESLONGNAME";
                    readonly value: "Special Agnostic Strategies";
                };
            };
            readonly runtimeVariables: {
                readonly phrases: {
                    readonly _inThisContext: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#PHRASES#_INTHISCONTEXT";
                        readonly value: "In this context";
                    };
                };
                readonly commentedDirectives: {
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
                readonly reactDirectives: {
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
                readonly modules: {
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
                readonly shortNames: {
                    readonly useServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USESERVERLOGICS";
                        readonly value: "Server Logics";
                    };
                    readonly useClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USECLIENTLOGICS";
                        readonly value: "Client Logics";
                    };
                    readonly useAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USEAGNOSTICLOGICS";
                        readonly value: "Agnostic Logics";
                    };
                    readonly useServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USESERVERCOMPONENTS";
                        readonly value: "Server Components";
                    };
                    readonly useClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USECLIENTCOMPONENTS";
                        readonly value: "Client Components";
                    };
                    readonly useAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USEAGNOSTICCOMPONENTS";
                        readonly value: "Agnostic Components";
                    };
                    readonly useServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USESERVERFUNCTIONS";
                        readonly value: "Server Functions";
                    };
                    readonly useClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USECLIENTCONTEXTS";
                        readonly value: "Client Contexts";
                    };
                    readonly useAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USEAGNOSTICCONDITIONS";
                        readonly value: "Agnostic Conditions";
                    };
                    readonly useAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#SHORTNAMES#USEAGNOSTICSTRATEGIES";
                        readonly value: "Agnostic Strategies";
                    };
                };
                readonly longNames: {
                    readonly useServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USESERVERLOGICS";
                        readonly value: "Prime Server Logics";
                    };
                    readonly useClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USECLIENTLOGICS";
                        readonly value: "Prime Client Logics";
                    };
                    readonly useAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USEAGNOSTICLOGICS";
                        readonly value: "Prime Agnostic Logics";
                    };
                    readonly useServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USESERVERCOMPONENTS";
                        readonly value: "Lineal Server Components";
                    };
                    readonly useClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USECLIENTCOMPONENTS";
                        readonly value: "Lineal Client Components";
                    };
                    readonly useAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USEAGNOSTICCOMPONENTS";
                        readonly value: "Lineal Agnostic Components";
                    };
                    readonly useServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USESERVERFUNCTIONS";
                        readonly value: "Special Server Functions";
                    };
                    readonly useClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USECLIENTCONTEXTS";
                        readonly value: "Special Client Contexts";
                    };
                    readonly useAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USEAGNOSTICCONDITIONS";
                        readonly value: "Special Agnostic Conditions";
                    };
                    readonly useAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#LONGNAMES#USEAGNOSTICSTRATEGIES";
                        readonly value: "Special Agnostic Strategies";
                    };
                };
                readonly rationales: {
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
                readonly tsExtensionsMessages: {
                    readonly useServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USESERVERLOGICS";
                        readonly value: "In this context, Prime Server Logics Modules must not have React JSX extensions (like `.tsx`).";
                    };
                    readonly useClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USECLIENTLOGICS";
                        readonly value: "In this context, Prime Client Logics Modules must not have React JSX extensions (like `.tsx`).";
                    };
                    readonly useAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICLOGICS";
                        readonly value: "In this context, Prime Agnostic Logics Modules must not have React JSX extensions (like `.tsx`).";
                    };
                    readonly useServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USESERVERCOMPONENTS";
                        readonly value: "In this context, Lineal Server Components Modules must have React JSX extensions (such as `.tsx`).";
                    };
                    readonly useClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USECLIENTCOMPONENTS";
                        readonly value: "In this context, Lineal Client Components Modules must have React JSX extensions (such as `.tsx`).";
                    };
                    readonly useAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICCOMPONENTS";
                        readonly value: "In this context, Lineal Agnostic Components Modules must have React JSX extensions (such as `.tsx`).";
                    };
                    readonly useServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USESERVERFUNCTIONS";
                        readonly value: "In this context, Special Server Functions Modules must not have React JSX extensions (like `.tsx`).";
                    };
                    readonly useClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USECLIENTCONTEXTS";
                        readonly value: "In this context, Special Client Contexts Modules must have React JSX extensions (such as `.tsx`).";
                    };
                    readonly useAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICCONDITIONS";
                        readonly value: "In this context, Special Agnostic Conditions Modules must have React JSX extensions (such as `.tsx`).";
                    };
                    readonly useAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICSTRATEGIES";
                        readonly value: "In this context, Special Agnostic Strategies Modules must have React JSX extensions (such as `.tsx`).";
                    };
                };
                readonly reactDirectivesMessages: {
                    readonly useServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USESERVERLOGICS";
                        readonly value: "In this context, Prime Server Logics Modules must have no React directive.";
                    };
                    readonly useClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USECLIENTLOGICS";
                        readonly value: "In this context, Prime Client Logics Modules must have the `\"use client\"` React directive.";
                    };
                    readonly useAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICLOGICS";
                        readonly value: "In this context, Prime Agnostic Logics Modules must have the `\"use agnostic\"` React directive.";
                    };
                    readonly useServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USESERVERCOMPONENTS";
                        readonly value: "In this context, Lineal Server Components Modules must have no React directive.";
                    };
                    readonly useClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USECLIENTCOMPONENTS";
                        readonly value: "In this context, Lineal Client Components Modules must have the `\"use client\"` React directive.";
                    };
                    readonly useAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICCOMPONENTS";
                        readonly value: "In this context, Lineal Agnostic Components Modules must have the `\"use agnostic\"` React directive.";
                    };
                    readonly useServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USESERVERFUNCTIONS";
                        readonly value: "In this context, Special Server Functions Modules must have the `\"use server\"` React directive.";
                    };
                    readonly useClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USECLIENTCONTEXTS";
                        readonly value: "In this context, Special Client Contexts Modules must have the `\"use client\"` React directive.";
                    };
                    readonly useAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICCONDITIONS";
                        readonly value: "In this context, Special Agnostic Conditions Modules must have no React directive.";
                    };
                    readonly useAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICSTRATEGIES";
                        readonly value: "In this context, Special Agnostic Strategies Modules must have no React directive.";
                    };
                };
                readonly dissimilarExportMessages: {
                    readonly serverLogicsClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSCLIENTLOGICS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICLOGICS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSSERVERCOMPONENTS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSCLIENTCOMPONENTS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICCOMPONENTS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSSERVERFUNCTIONS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSCLIENTCONTEXTS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverLogicsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use server logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSSERVERLOGICS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICLOGICS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSSERVERCOMPONENTS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSCLIENTCOMPONENTS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICCOMPONENTS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSSERVERFUNCTIONS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSCLIENTCONTEXTS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientLogicsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use client logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSSERVERLOGICS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSCLIENTLOGICS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSSERVERCOMPONENTS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSCLIENTCOMPONENTS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSAGNOSTICCOMPONENTS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSSERVERFUNCTIONS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSCLIENTCONTEXTS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticLogicsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use agnostic logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSSERVERLOGICS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSCLIENTLOGICS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICLOGICS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSSERVERCOMPONENTS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICCOMPONENTS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSSERVERFUNCTIONS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSCLIENTCONTEXTS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use client components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientComponentsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use client components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSSERVERLOGICS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSCLIENTLOGICS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSAGNOSTICLOGICS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSSERVERCOMPONENTS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSCLIENTCOMPONENTS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSSERVERFUNCTIONS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSCLIENTCONTEXTS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly agnosticComponentsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use agnostic components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSSERVERLOGICS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSCLIENTLOGICS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICLOGICS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSCLIENTCOMPONENTS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICCOMPONENTS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSSERVERFUNCTIONS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSCLIENTCONTEXTS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use server components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverComponentsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use server components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSSERVERLOGICS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSCLIENTLOGICS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICLOGICS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSSERVERCOMPONENTS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSCLIENTCOMPONENTS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICCOMPONENTS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsClientContexts: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSCLIENTCONTEXTS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use server functions'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.";
                    };
                    readonly serverFunctionsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsServerLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSSERVERLOGICS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsClientLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSCLIENTLOGICS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsAgnosticLogics: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICLOGICS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsServerComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSSERVERCOMPONENTS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsClientComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSCLIENTCOMPONENTS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsAgnosticComponents: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICCOMPONENTS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsServerFunctions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSSERVERFUNCTIONS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use server functions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsAgnosticConditions: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICCONDITIONS";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                    readonly clientContextsAgnosticStrategies: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICSTRATEGIES";
                        readonly value: "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.";
                    };
                };
            };
            readonly _PrimeEnvironmentLogics: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_PRIMEENVIRONMENTLOGICS";
                readonly value: "Prime Environment Logics";
            };
            readonly _PrimeEnvironmentLogicsModule: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_PRIMEENVIRONMENTLOGICSMODULE";
                readonly value: "Prime Environment Logics Module";
            };
            readonly _LinealEnvironmentComponents: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_LINEALENVIRONMENTCOMPONENTS";
                readonly value: "Lineal Environment Components";
            };
            readonly _LinealEnvironmentComponentsModule: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_LINEALENVIRONMENTCOMPONENTSMODULE";
                readonly value: "Lineal Environment Components Module";
            };
            readonly _SpecialEnvironmentDynamics: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_SPECIALENVIRONMENTDYNAMICS";
                readonly value: "Special Environment Dynamics";
            };
            readonly _SpecialEnvironmentDynamicsModule: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_SPECIALENVIRONMENTDYNAMICSMODULE";
                readonly value: "Special Environment Dynamics Module";
            };
            readonly canComposeOneAnother: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANCOMPOSEONEANOTHER";
                readonly value: "can compose with one another";
            };
            readonly shouldNeverServer: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVERSERVER";
                readonly value: "should never leak to the server";
            };
            readonly shouldNeverClient: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVERCLIENT";
                readonly value: "should never leak to the client";
            };
            readonly shouldNever: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVER";
                readonly value: "should never leak to the";
            };
            readonly runServerLikeClient: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNSERVERLIKECLIENT";
                readonly value: "can run safely on the server just like they can on the client";
            };
            readonly runClientLikeServer: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNCLIENTLIKESERVER";
                readonly value: "can run safely on the client just like they can on the server";
            };
            readonly areOKWith: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#AREOKWITH";
                readonly value: "are OK to be composed with";
            };
            readonly asLongAsThe: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#ASLONGASTHE";
                readonly value: "as long as the importing";
            };
            readonly notExportComponents: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#NOTEXPORTCOMPONENTS";
                readonly value: "by convention, does not export React components";
            };
            readonly cannotOnServer: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONSERVER";
                readonly value: "cannot be tinkered with on the server";
            };
            readonly cannotOnClient: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONCLIENT";
                readonly value: "cannot be tinkered with on the client";
            };
            readonly cannotOn: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTON";
                readonly value: "cannot be tinkered with on";
            };
            readonly asIfLinealThemselves: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#ASIFLINEALTHEMSELVES";
                readonly value: "as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves";
            };
            readonly cannotServerAndClient: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTSERVERANDCLIENT";
                readonly value: "cannot run on both the server and the client";
            };
            readonly cannotClientAndServer: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTCLIENTANDSERVER";
                readonly value: "cannot run on both the client and the server";
            };
            readonly cannotOnServerAndClient: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONSERVERANDCLIENT";
                readonly value: "cannot be tinkered with on both the server and the client";
            };
            readonly cannotOnClientAndServer: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONCLIENTANDSERVER";
                readonly value: "cannot be tinkered with on both the client and the server";
            };
            readonly bothServerAndClient: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#BOTHSERVERANDCLIENT";
                readonly value: "both the server and the client";
            };
            readonly bothClientAndServer: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#BOTHCLIENTANDSERVER";
                readonly value: "both the client and the server";
            };
            readonly beingFromServer: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGFROMSERVER";
                readonly value: "being from the server";
            };
            readonly beingFromClient: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGFROMCLIENT";
                readonly value: "being from the client";
            };
            readonly beingAgnostic: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGAGNOSTIC";
                readonly value: "being agnostic-environment logic";
            };
            readonly canSupport: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANSUPPORT";
                readonly value: "can safely support";
            };
            readonly canBeNestedInside: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#CANBENESTEDINSIDE";
                readonly value: "can be nested inside";
            };
            readonly toClientBoundaries: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#TOCLIENTBOUNDARIES";
                readonly value: "to create client boundaries";
            };
            readonly arentAllowed: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#ARENTALLOWED";
                readonly value: "aren't allowed because";
            };
            readonly noReactComponents: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#NOREACTCOMPONENTS";
                readonly value: "have no business working with React Components";
            };
            readonly exportedUtilize: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#EXPORTEDUTILIZE";
                readonly value: "The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.";
            };
            readonly exportedPascalCase: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#EXPORTEDPASCALCASE";
                readonly value: "The exported component's name should be in PascalCase, like `ReactComponent`.";
            };
            readonly areAllowed: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#AREALLOWED";
                readonly value: "are allowed because";
            };
            readonly agnosticComponentsCanAnyLogics: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSCANANYLOGICS";
                readonly value: "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.";
            };
            readonly serverFunctionsNoComponents: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSNOCOMPONENTS";
                readonly value: "aren't allowed because Special Server Functions have no business working with React Components";
            };
            readonly agnosticConditionsInvalid: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSINVALID";
                readonly value: "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.";
            };
            readonly agnosticStrategiesInvalid: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESINVALID";
                readonly value: "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.";
            };
            readonly validForAgnosticStrategies: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VALIDFORAGNOSTICSTRATEGIES";
                readonly value: "are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly";
            };
            readonly plugin: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#PLUGIN";
                readonly value: "plugin";
            };
            readonly rule: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RULE";
                readonly value: "rule";
            };
            readonly mustHave: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTHAVE";
                readonly value: "must have";
            };
            readonly mustNotHave: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTNOTHAVE";
                readonly value: "must not have";
            };
            readonly incompatibleCombination: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#INCOMPATIBLECOMBINATION";
                readonly value: "The commented directive could not pass validation due to an incompatible combination with its";
            };
            readonly _theKindIs: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_THEKINDIS";
                readonly value: "The kind of the current module is";
            };
            readonly thatOfTheModuleOfThe: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#THATOFTHEMODULEOFTHE";
                readonly value: "that of the module of the";
            };
            readonly highlightedHere: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#HIGHLIGHTEDHERE";
                readonly value: "highlighted here";
            };
            readonly _inThisContext: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_INTHISCONTEXT";
                readonly value: "In this context";
            };
            readonly tsExtension: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSION";
                readonly value: "TypeScript extension";
            };
            readonly tsExtensionFailedMessageIdB: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDB";
                readonly value: "In this context,";
            };
            readonly tsExtensionFailedMessageIdC1: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDC1";
                readonly value: "must not have React JSX extensions (like `.tsx`).";
            };
            readonly tsExtensionFailedMessageIdC2: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDC2";
                readonly value: "must have React JSX extensions (such as `.tsx`).";
            };
            readonly reactDirective: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVE";
                readonly value: "React directive";
            };
            readonly reactDirectiveFailedMessageIdB: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDB";
                readonly value: "In this context,";
            };
            readonly reactDirectiveFailedMessageIdC1: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC1";
                readonly value: "must have the `\"use server\"` React directive.";
            };
            readonly reactDirectiveFailedMessageIdC2: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC2";
                readonly value: "must have the `\"use client\"` React directive.";
            };
            readonly reactDirectiveFailedMessageIdC3: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC3";
                readonly value: "must have the `\"use agnostic\"` React directive.";
            };
            readonly reactDirectiveFailedMessageIdC4: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC4";
                readonly value: "must have no React directive.";
            };
            readonly blockedImportMessageIdB: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#BLOCKEDIMPORTMESSAGEIDB";
                readonly value: "In this context,";
            };
            readonly dissimilarExportMessageIdB: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDB";
                readonly value: "In this context,";
            };
            readonly dissimilarExportMessageIdC: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDC";
                readonly value: "from the current module and";
            };
            readonly dissimilarExportMessageIdD: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDD";
                readonly value: "from the module of the re-export need to be same.";
            };
            readonly dissimilarExportMessageIdE: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDE";
                readonly value: "can only re-export from modules of the same kind.";
            };
        };
        readonly sharedVariables: {
            readonly words: {};
            readonly phrases: {
                readonly directiveFirstArchitecture: {
                    readonly key: "EN#SHAREDVARIABLES#PHRASES#DIRECTIVEFIRSTARCHITECTURE";
                    readonly value: "Directive-First Architecture";
                };
            };
            readonly wordsAndPhrases: {
                readonly public: {
                    readonly words: {};
                    readonly phrases: {
                        readonly directiveFirstArchitecture: {
                            readonly key: "EN#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#DIRECTIVEFIRSTARCHITECTURE";
                            readonly value: "Directive-First Architecture";
                        };
                    };
                };
            };
            readonly public: {
                readonly commentedDirectives: {
                    readonly useServerLogics: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERLOGICS";
                        readonly value: "use server logics";
                    };
                    readonly useClientLogics: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTLOGICS";
                        readonly value: "use client logics";
                    };
                    readonly useAgnosticLogics: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS";
                        readonly value: "use agnostic logics";
                    };
                    readonly useServerComponents: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS";
                        readonly value: "use server components";
                    };
                    readonly useClientComponents: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS";
                        readonly value: "use client components";
                    };
                    readonly useAgnosticComponents: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS";
                        readonly value: "use agnostic components";
                    };
                    readonly useServerFunctions: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS";
                        readonly value: "use server functions";
                    };
                    readonly useClientContexts: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS";
                        readonly value: "use client contexts";
                    };
                    readonly useAgnosticConditions: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS";
                        readonly value: "use agnostic conditions";
                    };
                    readonly useAgnosticStrategies: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES";
                        readonly value: "use agnostic strategies";
                    };
                };
                readonly reactDirectives: {
                    readonly useServer: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USESERVER";
                        readonly value: "use server";
                    };
                    readonly useClient: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USECLIENT";
                        readonly value: "use client";
                    };
                    readonly useAgnostic: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USEAGNOSTIC";
                        readonly value: "use agnostic";
                    };
                };
            };
            readonly notRuntimeVariables: {
                readonly public: {};
            };
        };
    };
    readonly fr: {
        readonly tsDoc: {
            readonly src: {
                readonly eslint: {
                    readonly public: {
                        readonly consts: {
                            readonly names: {
                                readonly plugins: {
                                    readonly dfaReadonly: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY";
                                        readonly value: "dfa-readonly-plugin";
                                    };
                                };
                                readonly rules: {
                                    readonly importRules: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES";
                                        readonly value: "import-rules-rule";
                                    };
                                };
                            };
                            readonly descriptions: {
                                readonly plugins: {
                                    readonly dfaReadonly: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY";
                                        readonly value: "Le plugin ESLint au cœur de DFA Readonly, alimentant la config DFA Readonly à travers son unique `import-rules-rule` validant les imports inter-environnements sous l'architecture full-stack React.";
                                    };
                                };
                                readonly configs: {
                                    readonly dfaReadonly: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY";
                                        readonly value: "La config ESLint qui applique les règles d'import de l'Architecture à priorité directive (DFA) à travers votre projet. Ajoutez-la au tableau de configs de votre flat config ESLint en tant qu'élément additionnel en destructurant son object `{ ...dfaReadonlyConfig }`, puis adaptez les clés de l'objet destructuré comme bon vous semble. (Les exports `dfaReadonlyPluginName` et `importRulesRuleName` sont là pour vous aider.)";
                                    };
                                };
                                readonly _theRulesAre: {
                                    readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE";
                                    readonly value: "Les règles sont";
                                };
                                readonly rules: {
                                    readonly importRules: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES";
                                        readonly value: "Applique les règles d'import de l'Architecture à priorité directive en se basant sur la directive commentée du fichier qui importe et sur les directives commentées des fichiers qu'il importe et/ou ré-exporte.";
                                    };
                                };
                                readonly _theMessagesAre: {
                                    readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE";
                                    readonly value: "Les messages sont";
                                };
                                readonly messages: {
                                    readonly tsExtensionFailedA: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA";
                                        readonly value: "La directive commentée n'a pu être validée à cause d'une incompatibilité avec son extension TypeScript.";
                                    };
                                    readonly reactDirectiveFailedA: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA";
                                        readonly value: "La directive commentée n'a pu être validée à cause d'une incompatibilité avec sa directive React.";
                                    };
                                    readonly blockedImportA: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA";
                                        readonly value: "Le genre du module courant est incompatible avec celui du module importé ou re-exporté ici présent.";
                                    };
                                    readonly dissimilarExportA: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA";
                                        readonly value: "Le genre du module courant est différent de celui du module re-exporté ici présent.";
                                    };
                                };
                            };
                            readonly ids: {
                                readonly messages: {
                                    readonly tsExtensionFailed: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED";
                                        readonly value: "tsExtensionFailedMessageId";
                                    };
                                    readonly reactDirectiveFailed: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED";
                                        readonly value: "reactDirectiveFailedMessageId";
                                    };
                                    readonly blockedImport: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT";
                                        readonly value: "blockedImportMessageId";
                                    };
                                    readonly dissimilarExport: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT";
                                        readonly value: "dissimilarExportMessageId";
                                    };
                                };
                                readonly data: {
                                    readonly tsExtensionFailed: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED";
                                        readonly value: "tsExtensionFailedDataId";
                                    };
                                    readonly reactDirectiveFailed: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED";
                                        readonly value: "reactDirectiveFailedDataId";
                                    };
                                    readonly blockedImport: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT";
                                        readonly value: "blockedImportDataId";
                                    };
                                    readonly dissimilarExport: {
                                        readonly key: "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT";
                                        readonly value: "dissimilarExportDataId";
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly templateFunctions: {};
        readonly composedVariablesExclusives: {
            readonly words: {};
            readonly phrases: {};
            readonly runtimeVariables: {};
        };
        readonly sharedVariables: {
            readonly words: {};
            readonly phrases: {
                readonly directiveFirstArchitecture: {
                    readonly key: "FR#SHAREDVARIABLES#PHRASES#DIRECTIVEFIRSTARCHITECTURE";
                    readonly value: "Architecture à priorité directive";
                };
            };
            readonly wordsAndPhrases: {
                readonly public: {
                    readonly words: {};
                    readonly phrases: {
                        readonly directiveFirstArchitecture: {
                            readonly key: "FR#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#DIRECTIVEFIRSTARCHITECTURE";
                            readonly value: "Architecture à priorité directive";
                        };
                    };
                };
            };
            readonly public: {
                readonly commentedDirectives: {
                    readonly useServerLogics: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERLOGICS";
                        readonly value: "use server logics";
                    };
                    readonly useClientLogics: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTLOGICS";
                        readonly value: "use client logics";
                    };
                    readonly useAgnosticLogics: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS";
                        readonly value: "use agnostic logics";
                    };
                    readonly useServerComponents: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS";
                        readonly value: "use server components";
                    };
                    readonly useClientComponents: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS";
                        readonly value: "use client components";
                    };
                    readonly useAgnosticComponents: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS";
                        readonly value: "use agnostic components";
                    };
                    readonly useServerFunctions: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS";
                        readonly value: "use server functions";
                    };
                    readonly useClientContexts: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS";
                        readonly value: "use client contexts";
                    };
                    readonly useAgnosticConditions: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS";
                        readonly value: "use agnostic conditions";
                    };
                    readonly useAgnosticStrategies: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES";
                        readonly value: "use agnostic strategies";
                    };
                };
                readonly reactDirectives: {
                    readonly useServer: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USESERVER";
                        readonly value: "use server";
                    };
                    readonly useClient: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USECLIENT";
                        readonly value: "use client";
                    };
                    readonly useAgnostic: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USEAGNOSTIC";
                        readonly value: "use agnostic";
                    };
                };
            };
            readonly notRuntimeVariables: {
                readonly public: {};
            };
        };
    };
};
