import {
  highlightFirstLineOfCode as e,
  spaceOutESLintMessage as t,
  successFalse as n,
  successTrue as r,
} from "@lutherts/error-handling";
import { getTsconfig as i } from "get-tsconfig";
import a from "path";
import { ResolverFactory as o } from "oxc-resolver";
import {
  getSourceCodeFromPath as s,
  noInlineConfig as c,
  typeScriptAndJSXCompatible as l,
} from "@lutherts/get-sourcecode";
const u = {
    en: {
      tsDoc: {
        src: {
          lib: { consts: {} },
          eslint: {
            public: {
              consts: {
                names: {
                  plugins: {
                    dfaReadonly: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY`,
                      value: `dfa-readonly-plugin`,
                    },
                  },
                  rules: {
                    importRules: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES`,
                      value: `import-rules-rule`,
                    },
                  },
                },
                descriptions: {
                  plugins: {
                    dfaReadonly: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY`,
                      value:
                        "DFA Readonly's core ESLint plugin, powering the DFA Readonly config through its unique `import-rules-rule` validating cross-environment imports in the Fullstack React Architecture.",
                    },
                  },
                  configs: {
                    dfaReadonly: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY`,
                      value:
                        "The ESLint config that applies Directive-First Architecture (DFA) import rules across your project. Add it to your ESLint flat config's array of configs as an added element through object destructuration `{ ...dfaReadonlyConfig }`, then adapt the destructured object's keys as you see fit. (Exported members `dfaReadonlyPluginName` and `importRulesRuleName` are your friends.)",
                    },
                  },
                  _theRulesAre: {
                    key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE`,
                    value: `The rules are`,
                  },
                  rules: {
                    importRules: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES`,
                      value: `Enforces DFA (Directive-First Architecture) import rules based on the importing file's commented directive and on that of the files it imports and/or re-exports.`,
                    },
                  },
                  _theMessagesAre: {
                    key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE`,
                    value: `The messages are`,
                  },
                },
                ids: {
                  messages: {
                    tsExtensionFailed: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED`,
                      value: `tsExtensionFailedMessageId`,
                    },
                    tsExtensionFailedMessageIdA: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILEDMESSAGEIDA`,
                      value: `The commented directive could not pass validation due to an incompatible combination with its TypeScript extension.`,
                    },
                    reactDirectiveFailed: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED`,
                      value: `reactDirectiveFailedMessageId`,
                    },
                    reactDirectiveFailedMessageIdA: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILEDMESSAGEIDA`,
                      value: `The commented directive could not pass validation due to an incompatible combination with its React directive.`,
                    },
                    blockedImport: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT`,
                      value: `blockedImportMessageId`,
                    },
                    blockedImportMessageIdA: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORTMESSAGEIDA`,
                      value: `The kind of the current module is incompatible with that of the module of the import or re-export highlighted here.`,
                    },
                    dissimilarExport: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT`,
                      value: `dissimilarExportMessageId`,
                    },
                    dissimilarExportMessageIdA: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORTMESSAGEIDA`,
                      value: `The kind of the current module is dissimilar to that of the module of the re-export highlighted here.`,
                    },
                  },
                  data: {
                    tsExtensionFailed: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED`,
                      value: `tsExtensionFailedDataId`,
                    },
                    reactDirectiveFailed: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED`,
                      value: `reactDirectiveFailedDataId`,
                    },
                    blockedImport: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT`,
                      value: `blockedImportDataId`,
                    },
                    dissimilarExport: {
                      key: `EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT`,
                      value: `dissimilarExportDataId`,
                    },
                  },
                },
              },
            },
          },
        },
      },
      sharedVariables: {
        public: {
          names: {
            eslint: {
              plugins: {
                dfaReadonly: {
                  key: `EN#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#PLUGINS#DFAREADONLY`,
                  value: `dfa-readonly-plugin`,
                },
              },
              rules: {
                importRules: {
                  key: `EN#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#RULES#IMPORTRULES`,
                  value: `import-rules-rule`,
                },
              },
            },
          },
        },
      },
      composedVariablesExclusives: {
        templateFunctions: {},
        runtimeVariables: {
          names: {
            eslint: {
              plugins: {
                dfaReadonly: {
                  key: `EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#NAMES#ESLINT#PLUGINS#DFAREADONLY`,
                  value: `dfa-readonly-plugin`,
                },
              },
              rules: {
                importRules: {
                  key: `EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#NAMES#ESLINT#RULES#IMPORTRULES`,
                  value: `import-rules-rule`,
                },
              },
            },
          },
        },
        variables: {
          importRulesRule: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#IMPORTRULESRULE`,
            value: `importRulesRule`,
          },
        },
        arguments: {
          tsExtensionFailed: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#ARGUMENTS#TSEXTENSIONFAILED`,
            value: `tsExtensionFailed`,
          },
          reactDirectiveFailed: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#ARGUMENTS#REACTDIRECTIVEFAILED`,
            value: `reactDirectiveFailed`,
          },
          blockedImport: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#ARGUMENTS#BLOCKEDIMPORT`,
            value: `blockedImport`,
          },
          dissimilarExport: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#ARGUMENTS#DISSIMILAREXPORT`,
            value: `dissimilarExport`,
          },
        },
        useServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USESERVERLOGICS`,
          value: `use server logics`,
        },
        useClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USECLIENTLOGICS`,
          value: `use client logics`,
        },
        useAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USEAGNOSTICLOGICS`,
          value: `use agnostic logics`,
        },
        useServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USESERVERCOMPONENTS`,
          value: `use server components`,
        },
        useClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USECLIENTCOMPONENTS`,
          value: `use client components`,
        },
        useAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USEAGNOSTICCOMPONENTS`,
          value: `use agnostic components`,
        },
        useServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USESERVERFUNCTIONS`,
          value: `use server functions`,
        },
        useClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USECLIENTCONTEXTS`,
          value: `use client contexts`,
        },
        useAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USEAGNOSTICCONDITIONS`,
          value: `use agnostic conditions`,
        },
        useAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USEAGNOSTICSTRATEGIES`,
          value: `use agnostic strategies`,
        },
        useServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USESERVER`,
          value: `use server`,
        },
        useClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USECLIENT`,
          value: `use client`,
        },
        useAgnostic: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USEAGNOSTIC`,
          value: `use agnostic`,
        },
        use: { key: `EN#COMPOSEDVARIABLESEXCLUSIVES#USE`, value: `use` },
        server: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVER`,
          value: `server`,
        },
        client: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENT`,
          value: `client`,
        },
        agnostic: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTIC`,
          value: `agnostic`,
        },
        logics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#LOGICS`,
          value: `logics`,
        },
        components: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#COMPONENTS`,
          value: `components`,
        },
        serverLogicsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSSERVERLOGICS`,
          value: `Prime Server Logics can compose with one another.`,
        },
        serverLogicsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSCLIENTLOGICS`,
          value: `Prime Client Logics should never leak to the server.`,
        },
        serverLogicsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics can run safely on the server just like they can on the client.`,
        },
        serverLogicsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSSERVERCOMPONENTS`,
          value: `Lineal Server Components are OK to be composed with Prime Server Logics as long as the importing Prime Server Logics Module, by convention, does not export React components.`,
        },
        serverLogicsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSCLIENTCOMPONENTS`,
          value: `Lineal Client Components cannot be tinkered with on the server.`,
        },
        serverLogicsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.`,
        },
        serverLogicsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSSERVERFUNCTIONS`,
          value: `Special Server Functions, being able to import one another, can do so via Prime Server Logics, despite how superfluous this method may seem at first glance.`,
        },
        serverLogicsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components cannot be tinkered with on the server.`,
        },
        serverLogicsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.`,
        },
        serverLogicsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        clientLogicsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSSERVERLOGICS`,
          value: `Prime Server Logics should never leak to the client.`,
        },
        clientLogicsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSCLIENTLOGICS`,
          value: `Prime Client Logics can compose with one another.`,
        },
        clientLogicsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics can run safely on the client just like they can on the server.`,
        },
        clientLogicsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSSERVERCOMPONENTS`,
          value: `Lineal Server Components cannot be tinkered with on the client.`,
        },
        clientLogicsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSCLIENTCOMPONENTS`,
          value: `Lineal Client Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.`,
        },
        clientLogicsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.`,
        },
        clientLogicsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSSERVERFUNCTIONS`,
          value: `Special Server Functions can technically be assigned to Lineal Client Components being tinkered with within Prime Client Logics Modules.`,
        },
        clientLogicsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components.`,
        },
        clientLogicsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.`,
        },
        clientLogicsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        agnosticLogicsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSSERVERLOGICS`,
          value: `Prime Server Logics cannot run on both the server and the client.`,
        },
        agnosticLogicsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSCLIENTLOGICS`,
          value: `Prime Client Logics cannot run on both the client and the server.`,
        },
        agnosticLogicsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics can compose with one another.`,
        },
        agnosticLogicsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSSERVERCOMPONENTS`,
          value: `Lineal Server Components cannot be tinkered with on both the server and the client.`,
        },
        agnosticLogicsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSCLIENTCOMPONENTS`,
          value: `Lineal Client Components cannot be tinkered with on both the client and the server.`,
        },
        agnosticLogicsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.`,
        },
        agnosticLogicsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSSERVERFUNCTIONS`,
          value: `Special Server Functions can be modified on the server and on the client, but their use cases on both environments are not one-to-one compatible, since they're being addressed as functions on the server and as references on the client.`,
        },
        agnosticLogicsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components cannot be tinkered with on both the client and the server.`,
        },
        agnosticLogicsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.`,
        },
        agnosticLogicsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        serverComponentsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSSERVERLOGICS`,
          value: `Prime Server Logics, being from the server, can safely support Lineal Server Components.`,
        },
        serverComponentsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSCLIENTLOGICS`,
          value: `Prime Client Logics should never leak to the server.`,
        },
        serverComponentsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics can run safely on the server just like they can on the client.`,
        },
        serverComponentsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSSERVERCOMPONENTS`,
          value: `Lineal Server Components can compose with one another.`,
        },
        serverComponentsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSCLIENTCOMPONENTS`,
          value: `Lineal Client Components can be nested inside Lineal Server Components to create client boundaries.`,
        },
        serverComponentsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components can run safely on the server just like they can on the client.`,
        },
        serverComponentsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSSERVERFUNCTIONS`,
          value:
            "Special Server Functions can be passed to imported Lineal Client Components and imported Special Client Contexts Components within Lineal Server Components Modules, even though Lineal Server Components Modules and Lineal Server Components can make their own Special Server Functions through inline `'use server'` directives.",
        },
        serverComponentsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components can be nested inside Lineal Server Components to pass through child Lineal Server Components and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.`,
        },
        serverComponentsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client.`,
        },
        serverComponentsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        clientComponentsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSSERVERLOGICS`,
          value: `Prime Server Logics should never leak to the client.`,
        },
        clientComponentsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSCLIENTLOGICS`,
          value: `Prime Client Logics, being from the client, can safely support Lineal Client Components.`,
        },
        clientComponentsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics can run safely on the client just like they can on the server.`,
        },
        clientComponentsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSSERVERCOMPONENTS`,
          value: `Lineal Server Components cannot be the children of Lineal Client Components.`,
        },
        clientComponentsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSCLIENTCOMPONENTS`,
          value: `Lineal Client Components can compose with one another.`,
        },
        clientComponentsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components can run safely on the client just like they can on the server.`,
        },
        clientComponentsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSSERVERFUNCTIONS`,
          value: `Special Server Functions can be specifically triggered by Lineal Client Components.`,
        },
        clientComponentsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components can effectively become Lineal and render their children only on the client by being the children of Lineal Client Components.`,
        },
        clientComponentsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.`,
        },
        clientComponentsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        agnosticComponentsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSSERVERLOGICS`,
          value: `Prime Server Logics cannot run on both the server and the client.`,
        },
        agnosticComponentsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSCLIENTLOGICS`,
          value: `Prime Client Logics cannot run on both the client and the server.`,
        },
        agnosticComponentsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics, being agnostic-environment logic, can safely support Lineal Agnostic Components.`,
        },
        agnosticComponentsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSSERVERCOMPONENTS`,
          value: `Lineal Server Components, unlike Lineal Client Components, cannot make silos of their own on the opposing environment (the client in this case), and therefore cannot be executed agnostically from both the server and the client.`,
        },
        agnosticComponentsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSCLIENTCOMPONENTS`,
          value: `Lineal Client Components can be nested inside Lineal Agnostic Components to create client boundaries.`,
        },
        agnosticComponentsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components can compose with one another.`,
        },
        agnosticComponentsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSSERVERFUNCTIONS`,
          value: `Special Server Functions can be passed to Lineal Client Components and to Special Client Contexts Components as props when such components are also legally imported in Lineal Agnostic Components Modules.`,
        },
        agnosticComponentsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components can be nested inside Lineal Agnostic Components to pass through child Lineal Server Components when still on the Server Tree, and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components.`,
        },
        agnosticComponentsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.`,
        },
        agnosticComponentsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        serverFunctionsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSSERVERLOGICS`,
          value: `Prime Server Logics, being from the server, can safely support Special Server Functions.`,
        },
        serverFunctionsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSCLIENTLOGICS`,
          value: `Prime Client Logics should never leak to the server.`,
        },
        serverFunctionsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics can run safely on the server just like they can on the client.`,
        },
        serverFunctionsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSSERVERCOMPONENTS`,
          value: `Lineal Server Components aren't allowed because Special Server Functions have no business working with React Components.`,
        },
        serverFunctionsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSCLIENTCOMPONENTS`,
          value: `Lineal Client Components aren't allowed because Special Server Functions have no business working with React Components.`,
        },
        serverFunctionsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components aren't allowed because Special Server Functions have no business working with React Components.`,
        },
        serverFunctionsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSSERVERFUNCTIONS`,
          value: `Special Server Functions can compose with one another.`,
        },
        serverFunctionsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components aren't allowed because Special Server Functions have no business working with React Components.`,
        },
        serverFunctionsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Components and/or Logics aren't allowed because Special Server Functions have no business working with React Components.`,
        },
        serverFunctionsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        clientContextsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSSERVERLOGICS`,
          value: `Prime Server Logics should never leak to the client.`,
        },
        clientContextsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSCLIENTLOGICS`,
          value: `Prime Client Logics, being from the client, can safely support Special Client Contexts Components.`,
        },
        clientContextsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics can run safely on the client just like they can on the server.`,
        },
        clientContextsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSSERVERCOMPONENTS`,
          value:
            "Lineal Server Components may only pass through Special Client Contexts Components via the `children` prop within Lineal Server Components Modules.",
        },
        clientContextsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSCLIENTCOMPONENTS`,
          value: `Lineal Client Components can create client boundaries within Special Client Contexts Components.`,
        },
        clientContextsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components can run safely on the client just like they can on the server.`,
        },
        clientContextsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSSERVERFUNCTIONS`,
          value: `Special Server Functions can be specifically triggered by Special Client Contexts Components.`,
        },
        clientContextsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components can compose with one another.`,
        },
        clientContextsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server.`,
        },
        clientContextsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        agnosticConditionsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSSERVERLOGICS`,
          value:
            "Prime Server Logics are to be paired as server-side logics with client-side logics to form Special Agnostic Conditions Logics. The server-side logic is always the first assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.",
        },
        agnosticConditionsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSCLIENTLOGICS`,
          value:
            "Prime Client Logics are to be paired as client-side logics with server-side logics to form Special Agnostic Conditions Logics. The client-side logic is always the last assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.",
        },
        agnosticConditionsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSAGNOSTICLOGICS`,
          value:
            "Prime Agnostic Logics can take the place of server-side logics and/or client-side logics to form Special Agnostic Conditions Logics. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.",
        },
        agnosticConditionsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSSERVERCOMPONENTS`,
          value:
            "Lineal Server Components are to be paired as server-side components with client-side components to form Special Agnostic Conditions Components. The server-side component is always the first assigned. The exported component's name should be in PascalCase, like `ReactComponent`.",
        },
        agnosticConditionsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSCLIENTCOMPONENTS`,
          value:
            "Lineal Client Components are to be paired as client-side components with server-side components to form Special Agnostic Conditions Components. The client-side component is always the last assigned. The exported component's name should be in PascalCase, like `ReactComponent`.",
        },
        agnosticConditionsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSAGNOSTICCOMPONENTS`,
          value:
            "Lineal Agnostic Components can take the place of server-side components and/or client-side components to form Special Agnostic Conditions Components. The exported component's name should be in PascalCase, like `ReactComponent`.",
        },
        agnosticConditionsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSSERVERFUNCTIONS`,
          value: `Special Server Functions do not have one-to-one behavioral equivalents for the client that would satisfy Special Agnostic Conditions Modules.`,
        },
        agnosticConditionsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSCLIENTCONTEXTS`,
          value: `Special Client Contexts Components can be used as client-side arguments for Special Agnostic Conditions Components notably as counterparts to similar pass-through components selected as server-side arguments.`,
        },
        agnosticConditionsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.`,
        },
        agnosticConditionsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        agnosticStrategiesServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESSERVERLOGICS`,
          value: `Prime Server Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESCLIENTLOGICS`,
          value: `Prime Client Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESAGNOSTICLOGICS`,
          value: `Prime Agnostic Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESSERVERCOMPONENTS`,
          value: `Lineal Server Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESCLIENTCOMPONENTS`,
          value: `Lineal Client Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESAGNOSTICCOMPONENTS`,
          value: `Lineal Agnostic Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESSERVERFUNCTIONS`,
          value: `Special Server Functions Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESCLIENTCONTEXTS`,
          value: `Special Client Contexts Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly.`,
        },
        agnosticStrategiesAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESAGNOSTICCONDITIONS`,
          value: `Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.`,
        },
        agnosticStrategiesAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESAGNOSTICSTRATEGIES`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        serverLogicsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSSHORTNAME`,
          value: `Server Logics`,
        },
        serverLogicsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSLONGNAME`,
          value: `Prime Server Logics`,
        },
        serverLogicsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERLOGICSMODULE`,
          value: `Prime Server Logics Module`,
        },
        clientLogicsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSSHORTNAME`,
          value: `Client Logics`,
        },
        clientLogicsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSLONGNAME`,
          value: `Prime Client Logics`,
        },
        clientLogicsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTLOGICSMODULE`,
          value: `Prime Client Logics Module`,
        },
        agnosticLogicsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSSHORTNAME`,
          value: `Agnostic Logics`,
        },
        agnosticLogicsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSLONGNAME`,
          value: `Prime Agnostic Logics`,
        },
        agnosticLogicsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICLOGICSMODULE`,
          value: `Prime Agnostic Logics Module`,
        },
        serverComponentsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSSHORTNAME`,
          value: `Server Components`,
        },
        serverComponentsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSLONGNAME`,
          value: `Lineal Server Components`,
        },
        serverComponentsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERCOMPONENTSMODULE`,
          value: `Lineal Server Components Module`,
        },
        clientComponentsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSSHORTNAME`,
          value: `Client Components`,
        },
        clientComponentsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSLONGNAME`,
          value: `Lineal Client Components`,
        },
        clientComponentsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCOMPONENTSMODULE`,
          value: `Lineal Client Components Module`,
        },
        agnosticComponentsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSSHORTNAME`,
          value: `Agnostic Components`,
        },
        agnosticComponentsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSLONGNAME`,
          value: `Lineal Agnostic Components`,
        },
        agnosticComponentsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSMODULE`,
          value: `Lineal Agnostic Components Module`,
        },
        serverFunctionsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSSHORTNAME`,
          value: `Server Functions`,
        },
        serverFunctionsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSLONGNAME`,
          value: `Special Server Functions`,
        },
        serverFunctionsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSMODULE`,
          value: `Special Server Functions Module`,
        },
        clientContextsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSSHORTNAME`,
          value: `Client Contexts`,
        },
        clientContextsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSLONGNAME`,
          value: `Special Client Contexts`,
        },
        clientContextsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CLIENTCONTEXTSMODULE`,
          value: `Special Client Contexts Module`,
        },
        agnosticConditionsShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSSHORTNAME`,
          value: `Agnostic Conditions`,
        },
        agnosticConditionsLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSLONGNAME`,
          value: `Special Agnostic Conditions`,
        },
        agnosticConditionsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSMODULE`,
          value: `Special Agnostic Conditions Module`,
        },
        agnosticStrategiesShortName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESSHORTNAME`,
          value: `Agnostic Strategies`,
        },
        agnosticStrategiesLongName: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESLONGNAME`,
          value: `Special Agnostic Strategies`,
        },
        agnosticStrategiesModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESMODULE`,
          value: `Special Agnostic Strategies Module`,
        },
        _Prime: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_PRIME`,
          value: `Prime`,
        },
        _Lineal: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_LINEAL`,
          value: `Lineal`,
        },
        _Special: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_SPECIAL`,
          value: `Special`,
        },
        _Module: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_MODULE`,
          value: `Module`,
        },
        _Server: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_SERVER`,
          value: `Server`,
        },
        _Client: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_CLIENT`,
          value: `Client`,
        },
        _Agnostic: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_AGNOSTIC`,
          value: `Agnostic`,
        },
        _PrimeEnvironmentLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_PRIMEENVIRONMENTLOGICS`,
          value: `Prime Environment Logics`,
        },
        _PrimeEnvironmentLogicsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_PRIMEENVIRONMENTLOGICSMODULE`,
          value: `Prime Environment Logics Module`,
        },
        _LinealEnvironmentComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_LINEALENVIRONMENTCOMPONENTS`,
          value: `Lineal Environment Components`,
        },
        _LinealEnvironmentComponentsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_LINEALENVIRONMENTCOMPONENTSMODULE`,
          value: `Lineal Environment Components Module`,
        },
        _SpecialEnvironmentDynamics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_SPECIALENVIRONMENTDYNAMICS`,
          value: `Special Environment Dynamics`,
        },
        _SpecialEnvironmentDynamicsModule: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_SPECIALENVIRONMENTDYNAMICSMODULE`,
          value: `Special Environment Dynamics Module`,
        },
        _Environment: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_ENVIRONMENT`,
          value: `Environment`,
        },
        _Concrete: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_CONCRETE`,
          value: `Concrete`,
        },
        _Abstract: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_ABSTRACT`,
          value: `Abstract`,
        },
        _Logics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_LOGICS`,
          value: `Logics`,
        },
        _Components: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_COMPONENTS`,
          value: `Components`,
        },
        _Dynamics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_DYNAMICS`,
          value: `Dynamics`,
        },
        canComposeOneAnother: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANCOMPOSEONEANOTHER`,
          value: `can compose with one another`,
        },
        shouldNeverServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVERSERVER`,
          value: `should never leak to the server`,
        },
        shouldNeverClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVERCLIENT`,
          value: `should never leak to the client`,
        },
        shouldNever: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVER`,
          value: `should never leak to the`,
        },
        runServerLikeClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#RUNSERVERLIKECLIENT`,
          value: `can run safely on the server just like they can on the client`,
        },
        runClientLikeServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#RUNCLIENTLIKESERVER`,
          value: `can run safely on the client just like they can on the server`,
        },
        areOKWith: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AREOKWITH`,
          value: `are OK to be composed with`,
        },
        asLongAsThe: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#ASLONGASTHE`,
          value: `as long as the importing`,
        },
        notExportComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#NOTEXPORTCOMPONENTS`,
          value: `by convention, does not export React components`,
        },
        cannotOnServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONSERVER`,
          value: `cannot be tinkered with on the server`,
        },
        cannotOnClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONCLIENT`,
          value: `cannot be tinkered with on the client`,
        },
        cannotOn: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTON`,
          value: `cannot be tinkered with on`,
        },
        asIfLinealThemselves: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#ASIFLINEALTHEMSELVES`,
          value: `as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves`,
        },
        cannotServerAndClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTSERVERANDCLIENT`,
          value: `cannot run on both the server and the client`,
        },
        cannotClientAndServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTCLIENTANDSERVER`,
          value: `cannot run on both the client and the server`,
        },
        cannotOnServerAndClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONSERVERANDCLIENT`,
          value: `cannot be tinkered with on both the server and the client`,
        },
        cannotOnClientAndServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONCLIENTANDSERVER`,
          value: `cannot be tinkered with on both the client and the server`,
        },
        bothServerAndClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#BOTHSERVERANDCLIENT`,
          value: `both the server and the client`,
        },
        bothClientAndServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#BOTHCLIENTANDSERVER`,
          value: `both the client and the server`,
        },
        beingFromServer: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGFROMSERVER`,
          value: `being from the server`,
        },
        beingFromClient: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGFROMCLIENT`,
          value: `being from the client`,
        },
        beingAgnostic: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGAGNOSTIC`,
          value: `being agnostic-environment logic`,
        },
        canSupport: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANSUPPORT`,
          value: `can safely support`,
        },
        canBeNestedInside: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#CANBENESTEDINSIDE`,
          value: `can be nested inside`,
        },
        toClientBoundaries: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TOCLIENTBOUNDARIES`,
          value: `to create client boundaries`,
        },
        arentAllowed: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#ARENTALLOWED`,
          value: `aren't allowed because`,
        },
        noReactComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#NOREACTCOMPONENTS`,
          value: `have no business working with React Components`,
        },
        exportedUtilize: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#EXPORTEDUTILIZE`,
          value:
            "The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`.",
        },
        exportedPascalCase: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#EXPORTEDPASCALCASE`,
          value:
            "The exported component's name should be in PascalCase, like `ReactComponent`.",
        },
        areAllowed: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AREALLOWED`,
          value: `are allowed because`,
        },
        agnosticComponentsCanAnyLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSCANANYLOGICS`,
          value: `Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components.`,
        },
        serverFunctionsNoComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSNOCOMPONENTS`,
          value: `aren't allowed because Special Server Functions have no business working with React Components`,
        },
        agnosticConditionsInvalid: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSINVALID`,
          value: `Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client.`,
        },
        agnosticStrategiesInvalid: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESINVALID`,
          value: `Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead.`,
        },
        validForAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#VALIDFORAGNOSTICSTRATEGIES`,
          value: `are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly`,
        },
        plugin: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#PLUGIN`,
          value: `plugin`,
        },
        rule: { key: `EN#COMPOSEDVARIABLESEXCLUSIVES#RULE`, value: `rule` },
        mustHave: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTHAVE`,
          value: `must have`,
        },
        mustNotHave: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTNOTHAVE`,
          value: `must not have`,
        },
        incompatibleCombination: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#INCOMPATIBLECOMBINATION`,
          value: `The commented directive could not pass validation due to an incompatible combination with its`,
        },
        _theKindIs: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_THEKINDIS`,
          value: `The kind of the current module is`,
        },
        thatOfTheModuleOfThe: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#THATOFTHEMODULEOFTHE`,
          value: `that of the module of the`,
        },
        highlightedHere: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#HIGHLIGHTEDHERE`,
          value: `highlighted here`,
        },
        _inThisContext: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#_INTHISCONTEXT`,
          value: `In this context`,
        },
        tsExtension: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSION`,
          value: `TypeScript extension`,
        },
        tsExtensionFailedMessageIdB: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDB`,
          value: `In this context,`,
        },
        tsExtensionFailedMessageIdC1: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDC1`,
          value: "must not have React JSX extensions (like `.tsx`).",
        },
        tsExtensionFailedMessageIdC2: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDC2`,
          value: "must have React JSX extensions (such as `.tsx`).",
        },
        tsExtensionServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONSERVERLOGICS`,
          value:
            "In this context, Prime Server Logics Modules must not have React JSX extensions (like `.tsx`).",
        },
        tsExtensionClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONCLIENTLOGICS`,
          value:
            "In this context, Prime Client Logics Modules must not have React JSX extensions (like `.tsx`).",
        },
        tsExtensionAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONAGNOSTICLOGICS`,
          value:
            "In this context, Prime Agnostic Logics Modules must not have React JSX extensions (like `.tsx`).",
        },
        tsExtensionServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONSERVERCOMPONENTS`,
          value:
            "In this context, Lineal Server Components Modules must have React JSX extensions (such as `.tsx`).",
        },
        tsExtensionClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONCLIENTCOMPONENTS`,
          value:
            "In this context, Lineal Client Components Modules must have React JSX extensions (such as `.tsx`).",
        },
        tsExtensionAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONAGNOSTICCOMPONENTS`,
          value:
            "In this context, Lineal Agnostic Components Modules must have React JSX extensions (such as `.tsx`).",
        },
        tsExtensionServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONSERVERFUNCTIONS`,
          value:
            "In this context, Special Server Functions Modules must not have React JSX extensions (like `.tsx`).",
        },
        tsExtensionClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONCLIENTCONTEXTS`,
          value:
            "In this context, Special Client Contexts Modules must have React JSX extensions (such as `.tsx`).",
        },
        tsExtensionAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONAGNOSTICCONDITIONS`,
          value:
            "In this context, Special Agnostic Conditions Modules must have React JSX extensions (such as `.tsx`).",
        },
        tsExtensionAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONAGNOSTICSTRATEGIES`,
          value:
            "In this context, Special Agnostic Strategies Modules must have React JSX extensions (such as `.tsx`).",
        },
        reactDirective: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVE`,
          value: `React directive`,
        },
        reactDirectiveFailedMessageIdB: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDB`,
          value: `In this context,`,
        },
        reactDirectiveFailedMessageIdC1: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC1`,
          value: 'must have the `"use server"` React directive.',
        },
        reactDirectiveFailedMessageIdC2: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC2`,
          value: 'must have the `"use client"` React directive.',
        },
        reactDirectiveFailedMessageIdC3: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC3`,
          value: 'must have the `"use agnostic"` React directive.',
        },
        reactDirectiveFailedMessageIdC4: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC4`,
          value: `must have no React directive.`,
        },
        reactDirectiveServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVESERVERLOGICS`,
          value: `In this context, Prime Server Logics Modules must have no React directive.`,
        },
        reactDirectiveClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVECLIENTLOGICS`,
          value:
            'In this context, Prime Client Logics Modules must have the `"use client"` React directive.',
        },
        reactDirectiveAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEAGNOSTICLOGICS`,
          value:
            'In this context, Prime Agnostic Logics Modules must have the `"use agnostic"` React directive.',
        },
        reactDirectiveServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVESERVERCOMPONENTS`,
          value: `In this context, Lineal Server Components Modules must have no React directive.`,
        },
        reactDirectiveClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVECLIENTCOMPONENTS`,
          value:
            'In this context, Lineal Client Components Modules must have the `"use client"` React directive.',
        },
        reactDirectiveAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEAGNOSTICCOMPONENTS`,
          value:
            'In this context, Lineal Agnostic Components Modules must have the `"use agnostic"` React directive.',
        },
        reactDirectiveServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVESERVERFUNCTIONS`,
          value:
            'In this context, Special Server Functions Modules must have the `"use server"` React directive.',
        },
        reactDirectiveClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVECLIENTCONTEXTS`,
          value:
            'In this context, Special Client Contexts Modules must have the `"use client"` React directive.',
        },
        reactDirectiveAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEAGNOSTICCONDITIONS`,
          value: `In this context, Special Agnostic Conditions Modules must have no React directive.`,
        },
        reactDirectiveAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEAGNOSTICSTRATEGIES`,
          value: `In this context, Special Agnostic Strategies Modules must have no React directive.`,
        },
        blockedImportMessageIdB: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#BLOCKEDIMPORTMESSAGEIDB`,
          value: `In this context,`,
        },
        dissimilarExportMessageIdB: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDB`,
          value: `In this context,`,
        },
        dissimilarExportMessageIdC: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDC`,
          value: `from the current module and`,
        },
        dissimilarExportMessageIdD: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDD`,
          value: `from the module of the re-export need to be same.`,
        },
        dissimilarExportMessageIdE: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDE`,
          value: `can only re-export from modules of the same kind.`,
        },
        dissimilarExport: {
          serverLogicsClientLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSCLIENTLOGICS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsAgnosticLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICLOGICS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsServerComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSSERVERCOMPONENTS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsClientComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSCLIENTCOMPONENTS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsAgnosticComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICCOMPONENTS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsServerFunctions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSSERVERFUNCTIONS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsClientContexts: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSCLIENTCONTEXTS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use server logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          serverLogicsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use server logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsServerLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSSERVERLOGICS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsAgnosticLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICLOGICS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsServerComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSSERVERCOMPONENTS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsClientComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSCLIENTCOMPONENTS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsAgnosticComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICCOMPONENTS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsServerFunctions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSSERVERFUNCTIONS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsClientContexts: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSCLIENTCONTEXTS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use client logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          clientLogicsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use client logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsServerLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERLOGICS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsClientLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTLOGICS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsServerComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERCOMPONENTS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsClientComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTCOMPONENTS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsAgnosticComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICCOMPONENTS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsServerFunctions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERFUNCTIONS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsClientContexts: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTCONTEXTS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          agnosticLogicsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use agnostic logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
          },
          serverComponentsServerLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSSERVERLOGICS`,
            value:
              "In this context, `'use server components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsClientLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTLOGICS`,
            value:
              "In this context, `'use server components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsAgnosticLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICLOGICS`,
            value:
              "In this context, `'use server components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsClientComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTCOMPONENTS`,
            value:
              "In this context, `'use server components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsAgnosticComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICCOMPONENTS`,
            value:
              "In this context, `'use server components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsServerFunctions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSSERVERFUNCTIONS`,
            value:
              "In this context, `'use server components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsClientContexts: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTCONTEXTS`,
            value:
              "In this context, `'use server components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use server components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          serverComponentsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use server components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsServerLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERLOGICS`,
            value:
              "In this context, `'use client components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsClientLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSCLIENTLOGICS`,
            value:
              "In this context, `'use client components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsAgnosticLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICLOGICS`,
            value:
              "In this context, `'use client components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsServerComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERCOMPONENTS`,
            value:
              "In this context, `'use client components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsAgnosticComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICCOMPONENTS`,
            value:
              "In this context, `'use client components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsServerFunctions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERFUNCTIONS`,
            value:
              "In this context, `'use client components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsClientContexts: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSCLIENTCONTEXTS`,
            value:
              "In this context, `'use client components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use client components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          clientComponentsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use client components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsServerLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERLOGICS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsClientLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTLOGICS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsAgnosticLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICLOGICS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsServerComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERCOMPONENTS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsClientComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTCOMPONENTS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsServerFunctions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERFUNCTIONS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsClientContexts: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTCONTEXTS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          agnosticComponentsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use agnostic components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsServerLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSSERVERLOGICS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsClientLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTLOGICS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsAgnosticLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICLOGICS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsServerComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSSERVERCOMPONENTS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsClientComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTCOMPONENTS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsAgnosticComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICCOMPONENTS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsClientContexts: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTCONTEXTS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use server functions'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          serverFunctionsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use server functions'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
          },
          clientContextsServerLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERLOGICS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsClientLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSCLIENTLOGICS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsAgnosticLogics: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICLOGICS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsServerComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERCOMPONENTS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsClientComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSCLIENTCOMPONENTS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsAgnosticComponents: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICCOMPONENTS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsServerFunctions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERFUNCTIONS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use server functions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsAgnosticConditions: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICCONDITIONS`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
          clientContextsAgnosticStrategies: {
            key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICSTRATEGIES`,
            value:
              "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
          },
        },
        dissimilarExportServerLogicsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSCLIENTLOGICS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICLOGICS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSSERVERCOMPONENTS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSCLIENTCOMPONENTS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICCOMPONENTS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSSERVERFUNCTIONS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSCLIENTCONTEXTS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use server logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerLogicsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use server logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSSERVERLOGICS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICLOGICS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSSERVERCOMPONENTS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSCLIENTCOMPONENTS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICCOMPONENTS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSSERVERFUNCTIONS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSCLIENTCONTEXTS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use client logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientLogicsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use client logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSSERVERLOGICS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSCLIENTLOGICS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSSERVERCOMPONENTS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSCLIENTCOMPONENTS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSAGNOSTICCOMPONENTS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSSERVERFUNCTIONS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSCLIENTCONTEXTS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticLogicsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use agnostic logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSSERVERLOGICS`,
          value:
            "In this context, `'use client components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSCLIENTLOGICS`,
          value:
            "In this context, `'use client components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICLOGICS`,
          value:
            "In this context, `'use client components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSSERVERCOMPONENTS`,
          value:
            "In this context, `'use client components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICCOMPONENTS`,
          value:
            "In this context, `'use client components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSSERVERFUNCTIONS`,
          value:
            "In this context, `'use client components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSCLIENTCONTEXTS`,
          value:
            "In this context, `'use client components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use client components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientComponentsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use client components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSSERVERLOGICS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSCLIENTLOGICS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSAGNOSTICLOGICS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSSERVERCOMPONENTS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSCLIENTCOMPONENTS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSSERVERFUNCTIONS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSCLIENTCONTEXTS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportAgnosticComponentsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use agnostic components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSSERVERLOGICS`,
          value:
            "In this context, `'use server components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSCLIENTLOGICS`,
          value:
            "In this context, `'use server components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICLOGICS`,
          value:
            "In this context, `'use server components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSCLIENTCOMPONENTS`,
          value:
            "In this context, `'use server components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICCOMPONENTS`,
          value:
            "In this context, `'use server components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSSERVERFUNCTIONS`,
          value:
            "In this context, `'use server components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSCLIENTCONTEXTS`,
          value:
            "In this context, `'use server components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use server components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerComponentsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use server components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSSERVERLOGICS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSCLIENTLOGICS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICLOGICS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSSERVERCOMPONENTS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSCLIENTCOMPONENTS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICCOMPONENTS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsClientContexts: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSCLIENTCONTEXTS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use server functions'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportServerFunctionsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsServerLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSSERVERLOGICS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsClientLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSCLIENTLOGICS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsAgnosticLogics: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICLOGICS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsServerComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSSERVERCOMPONENTS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsClientComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSCLIENTCOMPONENTS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsAgnosticComponents: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICCOMPONENTS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsServerFunctions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSSERVERFUNCTIONS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use server functions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsAgnosticConditions: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICCONDITIONS`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
        dissimilarExportClientContextsAgnosticStrategies: {
          key: `EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICSTRATEGIES`,
          value:
            "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind.",
        },
      },
    },
    fr: {
      tsDoc: {
        src: {
          eslint: {
            public: {
              consts: {
                names: {
                  plugins: {
                    dfaReadonly: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY`,
                      value: `dfa-readonly-plugin`,
                    },
                  },
                  rules: {
                    importRules: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES`,
                      value: `import-rules-rule`,
                    },
                  },
                },
                descriptions: {
                  plugins: {
                    dfaReadonly: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY`,
                      value:
                        "Le plugin ESLint au cœur de DFA Readonly, alimentant la config DFA Readonly à travers son unique `import-rules-rule` validant les imports inter-environnements sous l'architecture full-stack React.",
                    },
                  },
                  configs: {
                    dfaReadonly: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY`,
                      value:
                        "La config ESLint qui applique les règles d'import de l'Architecture à priorité directive (DFA) à travers votre projet. Ajoutez-la au tableau de configs de votre flat config ESLint en tant qu'élément additionnel en destructurant son object `{ ...dfaReadonlyConfig }`, puis adaptez les clés de l'objet destructuré comme bon vous semble. (Les exports `dfaReadonlyPluginName` et `importRulesRuleName` sont là pour vous aider.)",
                    },
                  },
                  _theRulesAre: {
                    key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE`,
                    value: `Les règles sont`,
                  },
                  rules: {
                    importRules: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES`,
                      value: `Applique les règles d'import de l'Architecture à priorité directive en se basant sur la directive commentée du fichier qui importe et sur les directives commentées des fichiers qu'il importe et/ou ré-exporte.`,
                    },
                  },
                  _theMessagesAre: {
                    key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE`,
                    value: `Les messages sont`,
                  },
                },
                ids: {
                  messages: {
                    tsExtensionFailed: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED`,
                      value: `tsExtensionFailedMessageId`,
                    },
                    tsExtensionFailedMessageIdA: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILEDMESSAGEIDA`,
                      value: `La directive commentée n'a pu être validée à cause d'une incompatibilité avec son extension TypeScript.`,
                    },
                    reactDirectiveFailed: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED`,
                      value: `reactDirectiveFailedMessageId`,
                    },
                    reactDirectiveFailedMessageIdA: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILEDMESSAGEIDA`,
                      value: `La directive commentée n'a pu être validée à cause d'une incompatibilité avec sa directive React.`,
                    },
                    blockedImport: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT`,
                      value: `blockedImportMessageId`,
                    },
                    blockedImportMessageIdA: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORTMESSAGEIDA`,
                      value: `Le genre du module courant est incompatible avec celui du module importé ou re-exporté ici présent.`,
                    },
                    dissimilarExport: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT`,
                      value: `dissimilarExportMessageId`,
                    },
                    dissimilarExportMessageIdA: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORTMESSAGEIDA`,
                      value: `Le genre du module courant est différent de celui du module re-exporté ici présent.`,
                    },
                  },
                  data: {
                    tsExtensionFailed: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED`,
                      value: `tsExtensionFailedDataId`,
                    },
                    reactDirectiveFailed: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED`,
                      value: `reactDirectiveFailedDataId`,
                    },
                    blockedImport: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT`,
                      value: `blockedImportDataId`,
                    },
                    dissimilarExport: {
                      key: `FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT`,
                      value: `dissimilarExportDataId`,
                    },
                  },
                },
              },
            },
          },
        },
      },
      sharedVariables: {
        public: {
          names: {
            eslint: {
              plugins: {
                dfaReadonly: {
                  key: `FR#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#PLUGINS#DFAREADONLY`,
                  value: `dfa-readonly-plugin`,
                },
              },
              rules: {
                importRules: {
                  key: `FR#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#RULES#IMPORTRULES`,
                  value: `import-rules-rule`,
                },
              },
            },
          },
        },
      },
      composedVariablesExclusives: { variables: {}, arguments: {} },
    },
  },
  d = u.en.tsDoc.src.eslint.public.consts.names.plugins,
  f = u.en.tsDoc.src.eslint.public.consts.names.rules,
  ee = u.en.tsDoc.src.eslint.public.consts.descriptions.rules,
  p = u.en.tsDoc.src.eslint.public.consts.ids.messages,
  m = u.en.tsDoc.src.eslint.public.consts.ids.data,
  h = u.en.composedVariablesExclusives,
  te = d.dfaReadonly.value,
  ne = f.importRules.value,
  re = ee.importRules.value,
  g = p.tsExtensionFailed.value,
  _ = p.reactDirectiveFailed.value,
  v = p.blockedImport.value,
  y = p.dissimilarExport.value,
  ie = m.tsExtensionFailed.value,
  ae = m.reactDirectiveFailed.value,
  oe = m.blockedImport.value,
  se = m.dissimilarExport.value,
  ce = [`.js`, `.mjs`, `.cjs`, `.jsx`, `.mjsx`, `.cjsx`],
  b = new Set(ce),
  x = [`.ts`, `.mts`, `.cts`],
  S = new Set(x),
  C = [`.tsx`, `.mtsx`, `.ctsx`],
  w = new Set(C),
  T = [...x, ...C],
  le = new Set(T),
  E = h.useServerLogics.value,
  D = h.useClientLogics.value,
  O = h.useAgnosticLogics.value,
  k = h.useServerComponents.value,
  A = h.useClientComponents.value,
  j = h.useAgnosticComponents.value,
  M = h.useServerFunctions.value,
  N = h.useClientContexts.value,
  P = h.useAgnosticConditions.value,
  F = h.useAgnosticStrategies.value,
  I = [E, D, O, k, A, j, M, N, P, F],
  L = new Set(I),
  R = /** @type {const} */ ({
    [E]: h.serverLogicsModule.value,
    [D]: h.clientLogicsModule.value,
    [O]: h.agnosticLogicsModule.value,
    [k]: h.serverComponentsModule.value,
    [A]: h.clientComponentsModule.value,
    [j]: h.agnosticComponentsModule.value,
    [M]: h.serverFunctionsModule.value,
    [N]: h.clientContextsModule.value,
    [P]: h.agnosticConditionsModule.value,
    [F]: h.agnosticStrategiesModule.value,
  }),
  z = /** @type {const} */ ({
    [E]: S,
    [D]: S,
    [O]: S,
    [k]: w,
    [A]: w,
    [j]: w,
    [M]: S,
    [N]: w,
    [P]: w,
    [F]: w,
  }),
  B = h.useServer.value,
  V = h.useClient.value,
  H = h.useAgnostic.value,
  ue = new Set([B, V, H]),
  U = /** @type {const} */ ({
    [E]: null,
    [D]: V,
    [O]: H,
    [k]: null,
    [A]: V,
    [j]: H,
    [M]: B,
    [N]: V,
    [P]: null,
    [F]: null,
  }),
  de = /** @type {const} */ ({
    [E]: h.tsExtensionServerLogics.value,
    [D]: h.tsExtensionClientLogics.value,
    [O]: h.tsExtensionAgnosticLogics.value,
    [k]: h.tsExtensionServerComponents.value,
    [A]: h.tsExtensionClientComponents.value,
    [j]: h.tsExtensionAgnosticComponents.value,
    [M]: h.tsExtensionServerFunctions.value,
    [N]: h.tsExtensionClientContexts.value,
    [P]: h.tsExtensionAgnosticConditions.value,
    [F]: h.tsExtensionAgnosticStrategies.value,
  }),
  fe = /** @type {const} */ ({
    [E]: h.reactDirectiveServerLogics.value,
    [D]: h.reactDirectiveClientLogics.value,
    [O]: h.reactDirectiveAgnosticLogics.value,
    [k]: h.reactDirectiveServerComponents.value,
    [A]: h.reactDirectiveClientComponents.value,
    [j]: h.reactDirectiveAgnosticComponents.value,
    [M]: h.reactDirectiveServerFunctions.value,
    [N]: h.reactDirectiveClientContexts.value,
    [P]: h.reactDirectiveAgnosticConditions.value,
    [F]: h.reactDirectiveAgnosticStrategies.value,
  }),
  pe = {
    [E]: {
      [D]: h.dissimilarExportServerLogicsClientLogics.value,
      [O]: h.dissimilarExportServerLogicsAgnosticLogics.value,
      [k]: h.dissimilarExportServerLogicsServerComponents.value,
      [A]: h.dissimilarExportServerLogicsClientComponents.value,
      [j]: h.dissimilarExportServerLogicsAgnosticComponents.value,
      [M]: h.dissimilarExportServerLogicsServerFunctions.value,
      [N]: h.dissimilarExportServerLogicsClientContexts.value,
      [P]: h.dissimilarExportServerLogicsAgnosticConditions.value,
      [F]: h.dissimilarExportServerLogicsAgnosticStrategies.value,
    },
    [D]: {
      [E]: h.dissimilarExportClientLogicsServerLogics.value,
      [O]: h.dissimilarExportClientLogicsAgnosticLogics.value,
      [k]: h.dissimilarExportClientLogicsServerComponents.value,
      [A]: h.dissimilarExportClientLogicsClientComponents.value,
      [j]: h.dissimilarExportClientLogicsAgnosticComponents.value,
      [M]: h.dissimilarExportClientLogicsServerFunctions.value,
      [N]: h.dissimilarExportClientLogicsClientContexts.value,
      [P]: h.dissimilarExportClientLogicsAgnosticConditions.value,
      [F]: h.dissimilarExportClientLogicsAgnosticStrategies.value,
    },
    [O]: {
      [E]: h.dissimilarExportAgnosticLogicsServerLogics.value,
      [D]: h.dissimilarExportAgnosticLogicsClientLogics.value,
      [k]: h.dissimilarExportAgnosticLogicsServerComponents.value,
      [A]: h.dissimilarExportAgnosticLogicsClientComponents.value,
      [j]: h.dissimilarExportAgnosticLogicsAgnosticComponents.value,
      [M]: h.dissimilarExportAgnosticLogicsServerFunctions.value,
      [N]: h.dissimilarExportAgnosticLogicsClientContexts.value,
      [P]: h.dissimilarExportAgnosticLogicsAgnosticConditions.value,
      [F]: h.dissimilarExportAgnosticLogicsAgnosticStrategies.value,
    },
    [k]: {
      [E]: h.dissimilarExportServerComponentsServerLogics.value,
      [D]: h.dissimilarExportServerComponentsClientLogics.value,
      [O]: h.dissimilarExportServerComponentsAgnosticLogics.value,
      [A]: h.dissimilarExportServerComponentsClientComponents.value,
      [j]: h.dissimilarExportServerComponentsAgnosticComponents.value,
      [M]: h.dissimilarExportServerComponentsServerFunctions.value,
      [N]: h.dissimilarExportServerComponentsClientContexts.value,
      [P]: h.dissimilarExportServerComponentsAgnosticConditions.value,
      [F]: h.dissimilarExportServerComponentsAgnosticStrategies.value,
    },
    [A]: {
      [E]: h.dissimilarExportClientComponentsServerLogics.value,
      [D]: h.dissimilarExportClientComponentsClientLogics.value,
      [O]: h.dissimilarExportClientComponentsAgnosticLogics.value,
      [k]: h.dissimilarExportClientComponentsServerComponents.value,
      [j]: h.dissimilarExportClientComponentsAgnosticComponents.value,
      [M]: h.dissimilarExportClientComponentsServerFunctions.value,
      [N]: h.dissimilarExportClientComponentsClientContexts.value,
      [P]: h.dissimilarExportClientComponentsAgnosticConditions.value,
      [F]: h.dissimilarExportClientComponentsAgnosticStrategies.value,
    },
    [j]: {
      [E]: h.dissimilarExportAgnosticComponentsServerLogics.value,
      [D]: h.dissimilarExportAgnosticComponentsClientLogics.value,
      [O]: h.dissimilarExportAgnosticComponentsAgnosticLogics.value,
      [k]: h.dissimilarExportAgnosticComponentsServerComponents.value,
      [A]: h.dissimilarExportAgnosticComponentsClientComponents.value,
      [M]: h.dissimilarExportAgnosticComponentsServerFunctions.value,
      [N]: h.dissimilarExportAgnosticComponentsClientContexts.value,
      [P]: h.dissimilarExportAgnosticComponentsAgnosticConditions.value,
      [F]: h.dissimilarExportAgnosticComponentsAgnosticStrategies.value,
    },
    [M]: {
      [E]: h.dissimilarExportServerFunctionsServerLogics.value,
      [D]: h.dissimilarExportServerFunctionsClientLogics.value,
      [O]: h.dissimilarExportServerFunctionsAgnosticLogics.value,
      [k]: h.dissimilarExportServerFunctionsServerComponents.value,
      [A]: h.dissimilarExportServerFunctionsClientComponents.value,
      [j]: h.dissimilarExportServerFunctionsAgnosticComponents.value,
      [N]: h.dissimilarExportServerFunctionsClientContexts.value,
      [P]: h.dissimilarExportServerFunctionsAgnosticConditions.value,
      [F]: h.dissimilarExportServerFunctionsAgnosticStrategies.value,
    },
    [N]: {
      [E]: h.dissimilarExportClientContextsServerLogics.value,
      [D]: h.dissimilarExportClientContextsClientLogics.value,
      [O]: h.dissimilarExportClientContextsAgnosticLogics.value,
      [k]: h.dissimilarExportClientContextsServerComponents.value,
      [A]: h.dissimilarExportClientContextsClientComponents.value,
      [j]: h.dissimilarExportClientContextsAgnosticComponents.value,
      [M]: h.dissimilarExportClientContextsServerFunctions.value,
      [P]: h.dissimilarExportClientContextsAgnosticConditions.value,
      [F]: h.dissimilarExportClientContextsAgnosticStrategies.value,
    },
  },
  W = (e) => {
    let t = a.extname(e);
    return le.has(t) ? { tsExtension: t, ...r } : (b.has(t), n);
  },
  me = (e) =>
    e.length <= 2 ? n : { stringQuotesStripped: e.slice(1, -1), ...r },
  he = (e) => {
    let t = me(e);
    if (!t.success) return n;
    let { stringQuotesStripped: i } = t;
    return e.startsWith(`'`) && e.endsWith(`'`)
      ? { isSingleQuoted: !0, stringQuotesStripped: i, ...r }
      : e.startsWith(`"`) && e.endsWith(`"`)
        ? { isSingleQuoted: !1, stringQuotesStripped: i, ...r }
        : n;
  },
  G = (e) => {
    let t = e.getAllComments();
    if (t.length < 1) return null;
    let n = t[0];
    if (
      n.type === `Shebang` ||
      n.loc?.start?.line === void 0 ||
      n.loc.start.line > 3 ||
      n.loc?.start?.column === void 0 ||
      n.loc.start.column !== 0
    )
      return null;
    let r = n.value.trim(),
      i = he(r);
    if (!i.success) return null;
    let { stringQuotesStripped: a } = i;
    return L.has(a) ? a : null;
  },
  K = (e) => {
    let {
        ast: { body: t },
      } = e,
      n = t[0],
      r =
        n?.type === `ExpressionStatement` &&
        n.expression?.type === `Literal` &&
        typeof n.expression.value == `string`
          ? n.expression.value
          : null;
    return r === null || ue.has(r) ? r : null;
  },
  ge = (e, t) => (z[e].has(t) ? r : n),
  _e = (e, t) => (U[e] === t ? r : n),
  q = (e, t, n, i, a) => {
    let o = ge(e, n);
    if (!o.success)
      return (i({ loc: a, messageId: g, data: { [ie]: de[e] } }), o);
    let s = K(t),
      c = _e(e, s);
    return c.success
      ? { commentedDirective: e, reactDirective: s, ...r }
      : (i({ loc: a, messageId: _, data: { [ae]: fe[e] } }), c);
  },
  J = (e) => {
    let t = e.config.compilerOptions?.paths ?? {},
      n = a.dirname(e.path);
    return new o({
      extensions: T,
      alias: Object.entries(t).reduce(
        (e, [t, r]) => ((e[t] = r.map((e) => a.resolve(n, e))), e),
        {},
      ),
      modules: [],
    });
  },
  ve = (e, t, i, a) => {
    if (e === P || e === F) return n;
    let o = pe[e][t];
    return o ? (i({ loc: a, messageId: y, data: { [se]: o } }), n) : r;
  },
  ye = (e, t, r, i) => {
    let a = G(e);
    return a ? q(a, e, t, r, i) : n;
  },
  be = (e, t, a, o) => {
    let s = W(e);
    if (!s.success) return s;
    let { tsExtension: c } = s,
      l = i(e);
    if (!l) return n;
    let u = ye(t, c, a, o);
    if (!u.success) return u;
    let { commentedDirective: d } = u;
    return { importingFileCommentedDirective: d, resolver: J(l), ...r };
  },
  xe = (e, t) => `${R[e]}s are not allowed to import ${R[t]}s.`,
  Y = (e, t, n) => `${h._inThisContext.value}, ${xe(e, t)} ${n}`,
  Se = h.serverLogicsServerLogics.value,
  Ce = h.serverLogicsAgnosticLogics.value,
  we = h.serverLogicsServerComponents.value,
  Te = h.serverLogicsAgnosticComponents.value,
  Ee = h.serverLogicsServerFunctions.value,
  De = h.serverLogicsAgnosticConditions.value,
  X = /** @type {const} */ ({
    [E]: Se,
    [O]: Ce,
    [k]: we,
    [j]: Te,
    [M]: Ee,
    [P]: De,
  }),
  Oe = h.serverLogicsClientLogics.value,
  ke = h.serverLogicsClientComponents.value,
  Ae = h.serverLogicsClientContexts.value,
  je = h.serverLogicsAgnosticStrategies.value,
  Me = /** @type {const} */ ({
    [D]: Y(E, D, Oe),
    [A]: Y(E, A, ke),
    [N]: Y(E, N, Ae),
    [F]: Y(E, F, je),
  }),
  Ne = /** @type {const} */ ({ ...Me, ...X }),
  Pe = h.clientLogicsClientLogics.value,
  Fe = h.clientLogicsAgnosticLogics.value,
  Ie = h.clientLogicsClientComponents.value,
  Le = h.clientLogicsAgnosticComponents.value,
  Re = h.clientLogicsServerFunctions.value,
  ze = h.clientLogicsClientContexts.value,
  Be = h.clientLogicsAgnosticConditions.value,
  Ve = /** @type {const} */ ({
    [D]: Pe,
    [O]: Fe,
    [A]: Ie,
    [j]: Le,
    [M]: Re,
    [N]: ze,
    [P]: Be,
  }),
  He = h.clientLogicsServerLogics.value,
  Ue = h.clientLogicsServerComponents.value,
  We = h.clientLogicsAgnosticStrategies.value,
  Ge = /** @type {const} */ ({
    [E]: Y(D, E, He),
    [k]: Y(D, k, Ue),
    [F]: Y(D, F, We),
  }),
  Ke = /** @type {const} */ ({ ...Ge, ...Ve }),
  qe = h.agnosticLogicsAgnosticLogics.value,
  Je = h.agnosticLogicsAgnosticComponents.value,
  Ye = /** @type {const} */ ({ [O]: qe, [j]: Je }),
  Xe = h.agnosticLogicsServerLogics.value,
  Ze = h.agnosticLogicsClientLogics.value,
  Qe = h.agnosticLogicsServerComponents.value,
  $e = h.agnosticLogicsClientComponents.value,
  et = h.agnosticLogicsServerFunctions.value,
  tt = h.agnosticLogicsClientContexts.value,
  nt = h.agnosticLogicsAgnosticConditions.value,
  rt = h.agnosticLogicsAgnosticStrategies.value,
  it = /** @type {const} */ ({
    [E]: Y(O, E, Xe),
    [D]: Y(O, D, Ze),
    [k]: Y(O, k, Qe),
    [A]: Y(O, A, $e),
    [M]: Y(O, M, et),
    [N]: Y(O, N, tt),
    [P]: Y(O, P, nt),
    [F]: Y(O, F, rt),
  }),
  at = /** @type {const} */ ({ ...it, ...Ye }),
  ot = h.serverComponentsServerLogics.value,
  st = h.serverComponentsAgnosticLogics.value,
  ct = h.serverComponentsServerComponents.value,
  lt = h.serverComponentsClientComponents.value,
  ut = h.serverComponentsAgnosticComponents.value,
  dt = h.serverComponentsServerFunctions.value,
  ft = h.serverComponentsClientContexts.value,
  pt = h.serverComponentsAgnosticConditions.value,
  mt = /** @type {const} */ ({
    [E]: ot,
    [O]: st,
    [k]: ct,
    [A]: lt,
    [j]: ut,
    [M]: dt,
    [N]: ft,
    [P]: pt,
  }),
  ht = h.serverComponentsClientLogics.value,
  gt = h.serverComponentsAgnosticStrategies.value,
  _t = /** @type {const} */ ({ [D]: Y(k, D, ht), [F]: Y(k, F, gt) }),
  vt = /** @type {const} */ ({ ..._t, ...mt }),
  yt = h.clientComponentsClientLogics.value,
  bt = h.clientComponentsAgnosticLogics.value,
  xt = h.clientComponentsClientComponents.value,
  St = h.clientComponentsAgnosticComponents.value,
  Ct = h.clientComponentsServerFunctions.value,
  wt = h.clientComponentsClientContexts.value,
  Tt = h.clientComponentsAgnosticConditions.value,
  Et = /** @type {const} */ ({
    [D]: yt,
    [O]: bt,
    [A]: xt,
    [j]: St,
    [M]: Ct,
    [N]: wt,
    [P]: Tt,
  }),
  Dt = h.clientComponentsServerLogics.value,
  Ot = h.clientComponentsServerComponents.value,
  kt = h.clientComponentsAgnosticStrategies.value,
  At = /** @type {const} */ ({
    [E]: Y(A, E, Dt),
    [k]: Y(A, k, Ot),
    [F]: Y(A, F, kt),
  }),
  jt = /** @type {const} */ ({ ...At, ...Et }),
  Mt = h.agnosticComponentsAgnosticLogics.value,
  Nt = h.agnosticComponentsClientComponents.value,
  Pt = h.agnosticComponentsAgnosticComponents.value,
  Ft = h.agnosticComponentsServerFunctions.value,
  It = h.agnosticComponentsClientContexts.value,
  Lt = /** @type {const} */ ({ [O]: Mt, [A]: Nt, [j]: Pt, [M]: Ft, [N]: It }),
  Rt = h.agnosticComponentsServerLogics.value,
  zt = h.agnosticComponentsClientLogics.value,
  Bt = h.agnosticComponentsServerComponents.value,
  Vt = h.agnosticComponentsAgnosticConditions.value,
  Ht = h.agnosticComponentsAgnosticStrategies.value,
  Ut = /** @type {const} */ ({
    [E]: Y(j, E, Rt),
    [D]: Y(j, D, zt),
    [k]: Y(j, k, Bt),
    [P]: Y(j, P, Vt),
    [F]: Y(j, F, Ht),
  }),
  Wt = /** @type {const} */ ({ ...Ut, ...Lt }),
  Gt = h.serverFunctionsServerLogics.value,
  Kt = h.serverFunctionsAgnosticLogics.value,
  qt = h.serverFunctionsServerFunctions.value,
  Jt = /** @type {const} */ ({ [E]: Gt, [O]: Kt, [M]: qt }),
  Yt = h.serverFunctionsClientLogics.value,
  Xt = h.serverFunctionsServerComponents.value,
  Zt = h.serverFunctionsClientComponents.value,
  Qt = h.serverFunctionsAgnosticComponents.value,
  $t = h.serverFunctionsClientContexts.value,
  en = h.serverFunctionsAgnosticConditions.value,
  tn = h.serverFunctionsAgnosticStrategies.value,
  nn = /** @type {const} */ ({
    [D]: Y(M, D, Yt),
    [k]: Y(M, k, Xt),
    [A]: Y(M, A, Zt),
    [j]: Y(M, j, Qt),
    [N]: Y(M, N, $t),
    [P]: Y(M, P, en),
    [F]: Y(M, F, tn),
  }),
  rn = /** @type {const} */ ({ ...nn, ...Jt }),
  an = h.clientContextsClientLogics.value,
  on = h.clientContextsAgnosticLogics.value,
  sn = h.clientContextsClientComponents.value,
  cn = h.clientContextsAgnosticComponents.value,
  ln = h.clientContextsServerFunctions.value,
  un = h.clientContextsClientContexts.value,
  dn = h.clientContextsAgnosticConditions.value,
  fn = /** @type {const} */ ({
    [D]: an,
    [O]: on,
    [A]: sn,
    [j]: cn,
    [M]: ln,
    [N]: un,
    [P]: dn,
  }),
  pn = h.clientContextsServerLogics.value,
  mn = h.clientContextsServerComponents.value,
  hn = h.clientContextsAgnosticStrategies.value,
  gn = /** @type {const} */ ({
    [E]: Y(N, E, pn),
    [k]: Y(N, k, mn),
    [F]: Y(N, F, hn),
  }),
  _n = /** @type {const} */ ({ ...gn, ...fn }),
  vn = h.agnosticConditionsServerLogics.value,
  yn = h.agnosticConditionsClientLogics.value,
  bn = h.agnosticConditionsAgnosticLogics.value,
  xn = h.agnosticConditionsServerComponents.value,
  Sn = h.agnosticConditionsClientComponents.value,
  Cn = h.agnosticConditionsAgnosticComponents.value,
  wn = h.agnosticConditionsClientContexts.value,
  Tn = /** @type {const} */ ({
    [E]: vn,
    [D]: yn,
    [O]: bn,
    [k]: xn,
    [A]: Sn,
    [j]: Cn,
    [N]: wn,
  }),
  En = h.agnosticConditionsServerFunctions.value,
  Dn = h.agnosticConditionsAgnosticConditions.value,
  On = h.agnosticConditionsAgnosticStrategies.value,
  kn = /** @type {const} */ ({
    [M]: Y(P, M, En),
    [P]: Y(P, P, Dn),
    [F]: Y(P, F, On),
  }),
  An = /** @type {const} */ ({ ...kn, ...Tn }),
  jn = h.agnosticStrategiesServerLogics.value,
  Mn = h.agnosticStrategiesClientLogics.value,
  Nn = h.agnosticStrategiesAgnosticLogics.value,
  Pn = h.agnosticStrategiesServerComponents.value,
  Fn = h.agnosticStrategiesClientComponents.value,
  In = h.agnosticStrategiesAgnosticComponents.value,
  Ln = h.agnosticStrategiesServerFunctions.value,
  Rn = h.agnosticStrategiesClientContexts.value,
  zn = /** @type {const} */ ({
    [E]: jn,
    [D]: Mn,
    [O]: Nn,
    [k]: Pn,
    [A]: Fn,
    [j]: In,
    [M]: Ln,
    [N]: Rn,
  }),
  Bn = h.agnosticStrategiesAgnosticConditions.value,
  Vn = h.agnosticStrategiesAgnosticStrategies.value,
  Hn = /** @type {const} */ ({ [P]: Y(F, P, Bn), [F]: Y(F, F, Vn) }),
  Un = /** @type {const} */ ({ ...Hn, ...zn }),
  Wn = {
    [E]: X,
    [D]: Ve,
    [O]: Ye,
    [k]: mt,
    [A]: Et,
    [j]: Lt,
    [M]: Jt,
    [N]: fn,
    [P]: Tn,
    [F]: zn,
  },
  Gn = {
    [E]: Me,
    [D]: Ge,
    [O]: it,
    [k]: _t,
    [A]: At,
    [j]: Ut,
    [M]: nn,
    [N]: gn,
    [P]: kn,
    [F]: Hn,
  },
  Kn = {
    [E]: Ne,
    [D]: Ke,
    [O]: at,
    [k]: vt,
    [A]: jt,
    [j]: Wt,
    [M]: rn,
    [N]: _n,
    [P]: An,
    [F]: Un,
  },
  Z = (e, t, i, a, o, c) => {
    let l = t.resolveFileSync(i, e).path ?? null;
    if (!l) return n;
    let u = W(l);
    if (!u.success) return n;
    let { tsExtension: d } = u,
      f = s(l);
    if (!f.success) return n;
    let { sourceCode: ee } = f,
      p = ye(ee, d, o, c);
    if (!p.success) return n;
    let { commentedDirective: m } = p,
      h = Gn[a][m];
    return h
      ? (o({ loc: c, messageId: v, data: { [oe]: h } }), n)
      : { importedFileCommentedDirective: m, ...r };
  },
  qn = (e, t, n, r, i) => {
    if (e.importKind === `type`) return;
    let a = e.source.value;
    Z(a, t, n, r, i, e.loc);
  },
  Jn = (e, t, n, r, i) => {
    let a = e.source;
    if (a.type !== `Literal`) return;
    let o = a.value;
    typeof o == `string` && Z(o, t, n, r, i, e.loc);
  },
  Yn = (e, t, n, r, i) => {
    if (e.exportKind === `type`) return;
    let a = e.source;
    if (!a) return;
    let o = a.value,
      s = Z(o, t, n, r, i, e.loc);
    if (!s.success) return;
    let { importedFileCommentedDirective: c } = s;
    ve(r, c, i, e.loc);
  },
  Xn = Yn,
  Zn = {
    meta: {
      type: `problem`,
      docs: { description: re },
      schema: [],
      messages: {
        [g]: t(`${p.tsExtensionFailedMessageIdA.value}
{{ ${ie} }}`),
        [_]: t(`${p.reactDirectiveFailedMessageIdA.value}
{{ ${ae} }}`),
        [v]: t(`${p.blockedImportMessageIdA.value}
{{ ${oe} }}`),
        [y]: t(`${p.dissimilarExportMessageIdA.value}
{{ ${se} }}`),
      },
    },
    create: (t) => {
      let { sourceCode: n, filename: r, report: i } = t;
      if (!n) return;
      let a = be(r, n, i, e(n));
      if (!a.success) return {};
      let { importingFileCommentedDirective: o, resolver: s } = a;
      return {
        ImportDeclaration: (e) => qn(e, s, r, o, i),
        ImportExpression: (e) => Jn(e, s, r, o, i),
        ExportNamedDeclaration: (e) => Yn(e, s, r, o, i),
        ExportAllDeclaration: (e) => Xn(e, s, r, o, i),
      };
    },
  },
  Q = ne,
  Qn = { rules: { [Q]: Zn } },
  $ = te,
  $n = {
    files: T.map((e) => `**/*${e}`),
    ignores: T.map((e) => `**/*.x${e}`),
    plugins: { [$]: Qn },
    rules: { [`${$}/${Q}`]: `warn` },
    languageOptions: l,
    linterOptions: c,
  },
  er = {
    libraryKey: `_XTSX_CORE_READONLY`,
    libraryVariations: {
      EN: {
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY":
          "DFA Readonly's core ESLint plugin, powering the DFA Readonly config through its unique `import-rules-rule` validating cross-environment imports in the Fullstack React Architecture.",
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY":
          "The ESLint config that applies Directive-First Architecture (DFA) import rules across your project. Add it to your ESLint flat config's array of configs as an added element through object destructuration `{ ...dfaReadonlyConfig }`, then adapt the destructured object's keys as you see fit. (Exported members `dfaReadonlyPluginName` and `importRulesRuleName` are your friends.)",
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE": `The rules are`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES": `Enforces DFA (Directive-First Architecture) import rules based on the importing file's commented directive and on that of the files it imports and/or re-exports.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE": `The messages are`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED": `tsExtensionFailedMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILEDMESSAGEIDA": `The commented directive could not pass validation due to an incompatible combination with its TypeScript extension.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED": `reactDirectiveFailedMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILEDMESSAGEIDA": `The commented directive could not pass validation due to an incompatible combination with its React directive.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT": `blockedImportMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORTMESSAGEIDA": `The kind of the current module is incompatible with that of the module of the import or re-export highlighted here.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT": `dissimilarExportMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORTMESSAGEIDA": `The kind of the current module is dissimilar to that of the module of the re-export highlighted here.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED": `tsExtensionFailedDataId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED": `reactDirectiveFailedDataId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT": `blockedImportDataId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT": `dissimilarExportDataId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY": `dfa-readonly-plugin`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES": `import-rules-rule`,
        "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#PLUGINS#DFAREADONLY": `dfa-readonly-plugin`,
        "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#RULES#IMPORTRULES": `import-rules-rule`,
        "_XTSX_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#MAKESPECIFICVIOLATIONMESSAGE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_LOGICS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_LOGICS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_LOGICS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_COMPONENTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_COMPONENTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_COMPONENTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_FUNCTIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_CONTEXTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_CONDITIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_STRATEGIES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVESSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_COMMENTEDMODULES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSSETS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#NODIRECTIVE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_ALLOWEDIMPORTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_BLOCKEDIMPORTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_RATIONALES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#GETTSEXTENSIONFROMFILENAME": ``,
        "_XTSX_CORE_READONLY#PUBLIC#GETCOMMENTEDDIRECTIVEFROMSOURCECODE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#GETREACTDIRECTIVEFROMSOURCECODE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVER": ``,
        "_XTSX_CORE_READONLY#PUBLIC#HANDLEDISSIMILAREXPORT": ``,
        "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULENAME": ``,
        "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGIN": ``,
        "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGINNAME": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSMESSAGES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVESMESSAGES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_DISSIMILAREXPORTSMESSAGES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYCONFIG": ``,
      },
      FR: {
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY":
          "Le plugin ESLint au cœur de DFA Readonly, alimentant la config DFA Readonly à travers son unique `import-rules-rule` validant les imports inter-environnements sous l'architecture full-stack React.",
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY":
          "La config ESLint qui applique les règles d'import de l'Architecture à priorité directive (DFA) à travers votre projet. Ajoutez-la au tableau de configs de votre flat config ESLint en tant qu'élément additionnel en destructurant son object `{ ...dfaReadonlyConfig }`, puis adaptez les clés de l'objet destructuré comme bon vous semble. (Les exports `dfaReadonlyPluginName` et `importRulesRuleName` sont là pour vous aider.)",
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE": `Les règles sont`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES": `Applique les règles d'import de l'Architecture à priorité directive en se basant sur la directive commentée du fichier qui importe et sur les directives commentées des fichiers qu'il importe et/ou ré-exporte.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE": `Les messages sont`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILEDMESSAGEIDA": `La directive commentée n'a pu être validée à cause d'une incompatibilité avec son extension TypeScript.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILEDMESSAGEIDA": `La directive commentée n'a pu être validée à cause d'une incompatibilité avec sa directive React.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORTMESSAGEIDA": `Le genre du module courant est incompatible avec celui du module importé ou re-exporté ici présent.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORTMESSAGEIDA": `Le genre du module courant est différent de celui du module re-exporté ici présent.`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY": `dfa-readonly-plugin`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES": `import-rules-rule`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED": `tsExtensionFailedMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED": `reactDirectiveFailedMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT": `blockedImportMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT": `dissimilarExportMessageId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED": `tsExtensionFailedDataId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED": `reactDirectiveFailedDataId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT": `blockedImportDataId`,
        "_XTSX_CORE_READONLY#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT": `dissimilarExportDataId`,
        "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#PLUGINS#DFAREADONLY": `dfa-readonly-plugin`,
        "_XTSX_CORE_READONLY#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#RULES#IMPORTRULES": `import-rules-rule`,
        "_XTSX_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#MAKESPECIFICVIOLATIONMESSAGE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#JSEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSORIGINALEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSREACTEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#TSEXTENSIONSSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_LOGICS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_LOGICS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_LOGICS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_COMPONENTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_COMPONENTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_COMPONENTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER_FUNCTIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT_CONTEXTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_CONDITIONS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC_STRATEGIES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVESSET": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_COMMENTEDMODULES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSSETS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#NODIRECTIVE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_SERVER": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_CLIENT": ``,
        "_XTSX_CORE_READONLY#PUBLIC#USE_AGNOSTIC": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_ALLOWEDIMPORTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_BLOCKEDIMPORTS": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_RATIONALES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#GETTSEXTENSIONFROMFILENAME": ``,
        "_XTSX_CORE_READONLY#PUBLIC#GETCOMMENTEDDIRECTIVEFROMSOURCECODE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#GETREACTDIRECTIVEFROMSOURCECODE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#VALIDATECOMMENTEDDIRECTIVE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#MAKERESOLVER": ``,
        "_XTSX_CORE_READONLY#PUBLIC#HANDLEDISSIMILAREXPORT": ``,
        "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULE": ``,
        "_XTSX_CORE_READONLY#PUBLIC#IMPORTRULESRULENAME": ``,
        "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGIN": ``,
        "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYPLUGINNAME": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_TSEXTENSIONSMESSAGES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_REACTDIRECTIVESMESSAGES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#COMMENTEDDIRECTIVES_DISSIMILAREXPORTSMESSAGES": ``,
        "_XTSX_CORE_READONLY#PUBLIC#DFAREADONLYCONFIG": ``,
      },
    },
  };
export {
  j as USE_AGNOSTIC_COMPONENTS,
  P as USE_AGNOSTIC_CONDITIONS,
  O as USE_AGNOSTIC_LOGICS,
  F as USE_AGNOSTIC_STRATEGIES,
  A as USE_CLIENT_COMPONENTS,
  N as USE_CLIENT_CONTEXTS,
  D as USE_CLIENT_LOGICS,
  k as USE_SERVER_COMPONENTS,
  M as USE_SERVER_FUNCTIONS,
  E as USE_SERVER_LOGICS,
  er as commentVariablesData,
  I as commentedDirectives,
  L as commentedDirectivesSet,
  Wn as commentedDirectives_allowedImports,
  Gn as commentedDirectives_blockedImports,
  R as commentedDirectives_commentedModules,
  Kn as commentedDirectives_rationales,
  U as commentedDirectives_reactDirectives,
  z as commentedDirectives_tsExtensionsSets,
  $n as dfaReadonlyConfig,
  Qn as dfaReadonlyPlugin,
  $ as dfaReadonlyPluginName,
  G as getCommentedDirectiveFromSourceCode,
  K as getReactDirectiveFromSourceCode,
  W as getTsExtensionFromFilename,
  ve as handleDissimilarExport,
  Zn as importRulesRule,
  Q as importRulesRuleName,
  ce as jsExtensions,
  b as jsExtensionsSet,
  J as makeResolver,
  Y as makeSpecificViolationMessage,
  T as tsExtensions,
  le as tsExtensionsSet,
  x as tsOriginalExtensions,
  S as tsOriginalExtensionsSet,
  C as tsReactExtensions,
  w as tsReactExtensionsSet,
  q as validateCommentedDirective,
};
