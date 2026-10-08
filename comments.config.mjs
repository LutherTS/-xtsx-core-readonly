/** @private */
export const resolvedConfigData = /** @type {const} */ ({
  "en": {
    "tsDoc": {
      "src": {
        "eslint": {
          "public": {
            "consts": {
              "names": {
                "plugins": {
                  "dfaReadonly": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY",
                    "value": "dfa-readonly-plugin"
                  }
                },
                "rules": {
                  "importRules": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES",
                    "value": "import-rules-rule"
                  }
                }
              },
              "descriptions": {
                "plugins": {
                  "dfaReadonly": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY",
                    "value": "DFA Readonly's core ESLint plugin, powering the DFA Readonly config through its unique `import-rules-rule` validating cross-environment imports in the Fullstack React Architecture."
                  }
                },
                "configs": {
                  "dfaReadonly": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY",
                    "value": "The ESLint config that applies Directive-First Architecture (DFA) import rules across your project. Add it to your ESLint flat config's array of configs as an added element through object destructuration `{ ...dfaReadonlyConfig }`, then adapt the destructured object's keys as you see fit. (Exported members `dfaReadonlyPluginName` and `importRulesRuleName` are your friends.)"
                  }
                },
                "_theRulesAre": {
                  "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE",
                  "value": "The rules are"
                },
                "rules": {
                  "importRules": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES",
                    "value": "Enforces DFA (Directive-First Architecture) import rules based on the importing file's commented directive and on that of the files it imports and/or re-exports."
                  }
                },
                "_theMessagesAre": {
                  "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE",
                  "value": "The messages are"
                },
                "messages": {
                  "tsExtensionFailedA": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA",
                    "value": "The commented directive could not pass validation due to an incompatible combination with its TypeScript extension."
                  },
                  "reactDirectiveFailedA": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA",
                    "value": "The commented directive could not pass validation due to an incompatible combination with its React directive."
                  },
                  "blockedImportA": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA",
                    "value": "The kind of the current module is incompatible with that of the module of the import or re-export highlighted here."
                  },
                  "dissimilarExportA": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA",
                    "value": "The kind of the current module is dissimilar to that of the module of the re-export highlighted here."
                  }
                }
              },
              "ids": {
                "messages": {
                  "tsExtensionFailed": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED",
                    "value": "tsExtensionFailedMessageId"
                  },
                  "reactDirectiveFailed": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED",
                    "value": "reactDirectiveFailedMessageId"
                  },
                  "blockedImport": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT",
                    "value": "blockedImportMessageId"
                  },
                  "dissimilarExport": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT",
                    "value": "dissimilarExportMessageId"
                  }
                },
                "data": {
                  "tsExtensionFailed": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED",
                    "value": "tsExtensionFailedDataId"
                  },
                  "reactDirectiveFailed": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED",
                    "value": "reactDirectiveFailedDataId"
                  },
                  "blockedImport": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT",
                    "value": "blockedImportDataId"
                  },
                  "dissimilarExport": {
                    "key": "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT",
                    "value": "dissimilarExportDataId"
                  }
                }
              }
            }
          }
        }
      }
    },
    "templateFunctions": {},
    "composedVariablesExclusives": {
      "words": {
        "use": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#USE",
          "value": "use"
        },
        "server": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#SERVER",
          "value": "server"
        },
        "client": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#CLIENT",
          "value": "client"
        },
        "agnostic": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#AGNOSTIC",
          "value": "agnostic"
        },
        "logics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#LOGICS",
          "value": "logics"
        },
        "components": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#COMPONENTS",
          "value": "components"
        },
        "_Prime": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_PRIME",
          "value": "Prime"
        },
        "_Lineal": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_LINEAL",
          "value": "Lineal"
        },
        "_Special": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_SPECIAL",
          "value": "Special"
        },
        "_Server": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_SERVER",
          "value": "Server"
        },
        "_Client": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_CLIENT",
          "value": "Client"
        },
        "_Agnostic": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_AGNOSTIC",
          "value": "Agnostic"
        },
        "_Logics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_LOGICS",
          "value": "Logics"
        },
        "_Components": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_COMPONENTS",
          "value": "Components"
        },
        "_Dynamics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_DYNAMICS",
          "value": "Dynamics"
        },
        "_Module": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_MODULE",
          "value": "Module"
        },
        "_Concrete": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_CONCRETE",
          "value": "Concrete"
        },
        "_Abstract": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_ABSTRACT",
          "value": "Abstract"
        },
        "_Environment": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#_ENVIRONMENT",
          "value": "Environment"
        }
      },
      "phrases": {
        "serverLogicsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERLOGICSSHORTNAME",
          "value": "Server Logics"
        },
        "clientLogicsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTLOGICSSHORTNAME",
          "value": "Client Logics"
        },
        "agnosticLogicsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICLOGICSSHORTNAME",
          "value": "Agnostic Logics"
        },
        "serverComponentsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERCOMPONENTSSHORTNAME",
          "value": "Server Components"
        },
        "clientComponentsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCOMPONENTSSHORTNAME",
          "value": "Client Components"
        },
        "agnosticComponentsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCOMPONENTSSHORTNAME",
          "value": "Agnostic Components"
        },
        "serverFunctionsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERFUNCTIONSSHORTNAME",
          "value": "Server Functions"
        },
        "clientContextsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCONTEXTSSHORTNAME",
          "value": "Client Contexts"
        },
        "agnosticConditionsShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCONDITIONSSHORTNAME",
          "value": "Agnostic Conditions"
        },
        "agnosticStrategiesShortName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICSTRATEGIESSHORTNAME",
          "value": "Agnostic Strategies"
        },
        "serverLogicsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERLOGICSLONGNAME",
          "value": "Prime Server Logics"
        },
        "clientLogicsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTLOGICSLONGNAME",
          "value": "Prime Client Logics"
        },
        "agnosticLogicsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICLOGICSLONGNAME",
          "value": "Prime Agnostic Logics"
        },
        "serverComponentsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERCOMPONENTSLONGNAME",
          "value": "Lineal Server Components"
        },
        "clientComponentsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCOMPONENTSLONGNAME",
          "value": "Lineal Client Components"
        },
        "agnosticComponentsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCOMPONENTSLONGNAME",
          "value": "Lineal Agnostic Components"
        },
        "serverFunctionsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#SERVERFUNCTIONSLONGNAME",
          "value": "Special Server Functions"
        },
        "clientContextsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#CLIENTCONTEXTSLONGNAME",
          "value": "Special Client Contexts"
        },
        "agnosticConditionsLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICCONDITIONSLONGNAME",
          "value": "Special Agnostic Conditions"
        },
        "agnosticStrategiesLongName": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PHRASES#AGNOSTICSTRATEGIESLONGNAME",
          "value": "Special Agnostic Strategies"
        }
      },
      "runtimeVariables": {
        "phrases": {
          "_inThisContext": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#PHRASES#_INTHISCONTEXT",
            "value": "In this context"
          }
        },
        "commentedDirectives": {
          "useServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USESERVERLOGICS",
            "value": "use server logics"
          },
          "useClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USECLIENTLOGICS",
            "value": "use client logics"
          },
          "useAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS",
            "value": "use agnostic logics"
          },
          "useServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS",
            "value": "use server components"
          },
          "useClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS",
            "value": "use client components"
          },
          "useAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS",
            "value": "use agnostic components"
          },
          "useServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS",
            "value": "use server functions"
          },
          "useClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS",
            "value": "use client contexts"
          },
          "useAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS",
            "value": "use agnostic conditions"
          },
          "useAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES",
            "value": "use agnostic strategies"
          }
        },
        "reactDirectives": {
          "useServer": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVES#USESERVER",
            "value": "use server"
          },
          "useClient": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVES#USECLIENT",
            "value": "use client"
          },
          "useAgnostic": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVES#USEAGNOSTIC",
            "value": "use agnostic"
          }
        },
        "modules": {
          "useServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USESERVERLOGICS",
            "value": "Prime Server Logics Module"
          },
          "useClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USECLIENTLOGICS",
            "value": "Prime Client Logics Module"
          },
          "useAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics Module"
          },
          "useServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USESERVERCOMPONENTS",
            "value": "Lineal Server Components Module"
          },
          "useClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USECLIENTCOMPONENTS",
            "value": "Lineal Client Components Module"
          },
          "useAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components Module"
          },
          "useServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USESERVERFUNCTIONS",
            "value": "Special Server Functions Module"
          },
          "useClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USECLIENTCONTEXTS",
            "value": "Special Client Contexts Module"
          },
          "useAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Module"
          },
          "useAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MODULES#USEAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Module"
          }
        },
        "rationales": {
          "serverLogicsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSSERVERLOGICS",
            "value": "Prime Server Logics can compose with one another."
          },
          "serverLogicsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSCLIENTLOGICS",
            "value": "Prime Client Logics should never leak to the server."
          },
          "serverLogicsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can run safely on the server just like they can on the client."
          },
          "serverLogicsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSSERVERCOMPONENTS",
            "value": "Lineal Server Components are OK to be composed with Prime Server Logics as long as the importing Prime Server Logics Module, by convention, does not export React components."
          },
          "serverLogicsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSCLIENTCOMPONENTS",
            "value": "Lineal Client Components cannot be tinkered with on the server."
          },
          "serverLogicsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components."
          },
          "serverLogicsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSSERVERFUNCTIONS",
            "value": "Special Server Functions, being able to import one another, can do so via Prime Server Logics, despite how superfluous this method may seem at first glance."
          },
          "serverLogicsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components cannot be tinkered with on the server."
          },
          "serverLogicsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client."
          },
          "serverLogicsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERLOGICSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "clientLogicsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSSERVERLOGICS",
            "value": "Prime Server Logics should never leak to the client."
          },
          "clientLogicsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSCLIENTLOGICS",
            "value": "Prime Client Logics can compose with one another."
          },
          "clientLogicsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can run safely on the client just like they can on the server."
          },
          "clientLogicsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSSERVERCOMPONENTS",
            "value": "Lineal Server Components cannot be tinkered with on the client."
          },
          "clientLogicsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSCLIENTCOMPONENTS",
            "value": "Lineal Client Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components."
          },
          "clientLogicsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components."
          },
          "clientLogicsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSSERVERFUNCTIONS",
            "value": "Special Server Functions can technically be assigned to Lineal Client Components being tinkered with within Prime Client Logics Modules."
          },
          "clientLogicsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components are OK to be composed with Prime Client Logics as long as the importing Prime Client Logics Module, by convention, does not export React components."
          },
          "clientLogicsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server."
          },
          "clientLogicsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTLOGICSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "agnosticLogicsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSSERVERLOGICS",
            "value": "Prime Server Logics cannot run on both the server and the client."
          },
          "agnosticLogicsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSCLIENTLOGICS",
            "value": "Prime Client Logics cannot run on both the client and the server."
          },
          "agnosticLogicsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can compose with one another."
          },
          "agnosticLogicsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSSERVERCOMPONENTS",
            "value": "Lineal Server Components cannot be tinkered with on both the server and the client."
          },
          "agnosticLogicsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSCLIENTCOMPONENTS",
            "value": "Lineal Client Components cannot be tinkered with on both the client and the server."
          },
          "agnosticLogicsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components."
          },
          "agnosticLogicsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSSERVERFUNCTIONS",
            "value": "Special Server Functions can be modified on the server and on the client, but their use cases on both environments are not one-to-one compatible, since they're being addressed as functions on the server and as references on the client."
          },
          "agnosticLogicsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components cannot be tinkered with on both the client and the server."
          },
          "agnosticLogicsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client."
          },
          "agnosticLogicsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICLOGICSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "serverComponentsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSSERVERLOGICS",
            "value": "Prime Server Logics, being from the server, can safely support Lineal Server Components."
          },
          "serverComponentsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSCLIENTLOGICS",
            "value": "Prime Client Logics should never leak to the server."
          },
          "serverComponentsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can run safely on the server just like they can on the client."
          },
          "serverComponentsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSSERVERCOMPONENTS",
            "value": "Lineal Server Components can compose with one another."
          },
          "serverComponentsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSCLIENTCOMPONENTS",
            "value": "Lineal Client Components can be nested inside Lineal Server Components to create client boundaries."
          },
          "serverComponentsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components can run safely on the server just like they can on the client."
          },
          "serverComponentsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSSERVERFUNCTIONS",
            "value": "Special Server Functions can be passed to imported Lineal Client Components and imported Special Client Contexts Components within Lineal Server Components Modules, even though Lineal Server Components Modules and Lineal Server Components can make their own Special Server Functions through inline `'use server'` directives."
          },
          "serverComponentsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components can be nested inside Lineal Server Components to pass through child Lineal Server Components and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components."
          },
          "serverComponentsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the server just like they can on the client."
          },
          "serverComponentsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERCOMPONENTSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "clientComponentsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSSERVERLOGICS",
            "value": "Prime Server Logics should never leak to the client."
          },
          "clientComponentsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSCLIENTLOGICS",
            "value": "Prime Client Logics, being from the client, can safely support Lineal Client Components."
          },
          "clientComponentsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can run safely on the client just like they can on the server."
          },
          "clientComponentsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSSERVERCOMPONENTS",
            "value": "Lineal Server Components cannot be the children of Lineal Client Components."
          },
          "clientComponentsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSCLIENTCOMPONENTS",
            "value": "Lineal Client Components can compose with one another."
          },
          "clientComponentsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components can run safely on the client just like they can on the server."
          },
          "clientComponentsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSSERVERFUNCTIONS",
            "value": "Special Server Functions can be specifically triggered by Lineal Client Components."
          },
          "clientComponentsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components can effectively become Lineal and render their children only on the client by being the children of Lineal Client Components."
          },
          "clientComponentsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server."
          },
          "clientComponentsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCOMPONENTSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "agnosticComponentsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSSERVERLOGICS",
            "value": "Prime Server Logics cannot run on both the server and the client."
          },
          "agnosticComponentsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSCLIENTLOGICS",
            "value": "Prime Client Logics cannot run on both the client and the server."
          },
          "agnosticComponentsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics, being agnostic-environment logic, can safely support Lineal Agnostic Components."
          },
          "agnosticComponentsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSSERVERCOMPONENTS",
            "value": "Lineal Server Components, unlike Lineal Client Components, cannot make silos of their own on the opposing environment (the client in this case), and therefore cannot be executed agnostically from both the server and the client."
          },
          "agnosticComponentsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSCLIENTCOMPONENTS",
            "value": "Lineal Client Components can be nested inside Lineal Agnostic Components to create client boundaries."
          },
          "agnosticComponentsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components can compose with one another."
          },
          "agnosticComponentsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSSERVERFUNCTIONS",
            "value": "Special Server Functions can be passed to Lineal Client Components and to Special Client Contexts Components as props when such components are also legally imported in Lineal Agnostic Components Modules."
          },
          "agnosticComponentsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components can be nested inside Lineal Agnostic Components to pass through child Lineal Server Components when still on the Server Tree, and to wrap some of the tree with client state accessible through child Lineal Client Components and child Special Client Contexts Components."
          },
          "agnosticComponentsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client."
          },
          "agnosticComponentsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "serverFunctionsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSSERVERLOGICS",
            "value": "Prime Server Logics, being from the server, can safely support Special Server Functions."
          },
          "serverFunctionsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSCLIENTLOGICS",
            "value": "Prime Client Logics should never leak to the server."
          },
          "serverFunctionsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can run safely on the server just like they can on the client."
          },
          "serverFunctionsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSSERVERCOMPONENTS",
            "value": "Lineal Server Components aren't allowed because Special Server Functions have no business working with React Components."
          },
          "serverFunctionsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSCLIENTCOMPONENTS",
            "value": "Lineal Client Components aren't allowed because Special Server Functions have no business working with React Components."
          },
          "serverFunctionsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components aren't allowed because Special Server Functions have no business working with React Components."
          },
          "serverFunctionsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSSERVERFUNCTIONS",
            "value": "Special Server Functions can compose with one another."
          },
          "serverFunctionsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components aren't allowed because Special Server Functions have no business working with React Components."
          },
          "serverFunctionsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Components and/or Logics aren't allowed because Special Server Functions have no business working with React Components."
          },
          "serverFunctionsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#SERVERFUNCTIONSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "clientContextsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSSERVERLOGICS",
            "value": "Prime Server Logics should never leak to the client."
          },
          "clientContextsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSCLIENTLOGICS",
            "value": "Prime Client Logics, being from the client, can safely support Special Client Contexts Components."
          },
          "clientContextsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can run safely on the client just like they can on the server."
          },
          "clientContextsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSSERVERCOMPONENTS",
            "value": "Lineal Server Components may only pass through Special Client Contexts Components via the `children` prop within Lineal Server Components Modules."
          },
          "clientContextsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSCLIENTCOMPONENTS",
            "value": "Lineal Client Components can create client boundaries within Special Client Contexts Components."
          },
          "clientContextsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components can run safely on the client just like they can on the server."
          },
          "clientContextsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSSERVERFUNCTIONS",
            "value": "Special Server Functions can be specifically triggered by Special Client Contexts Components."
          },
          "clientContextsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components can compose with one another."
          },
          "clientContextsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Components and/or Logics, as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves, can run safely on the client just like they can on the server."
          },
          "clientContextsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#CLIENTCONTEXTSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "agnosticConditionsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSSERVERLOGICS",
            "value": "Prime Server Logics are to be paired as server-side logics with client-side logics to form Special Agnostic Conditions Logics. The server-side logic is always the first assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`."
          },
          "agnosticConditionsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSCLIENTLOGICS",
            "value": "Prime Client Logics are to be paired as client-side logics with server-side logics to form Special Agnostic Conditions Logics. The client-side logic is always the last assigned. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`."
          },
          "agnosticConditionsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics can take the place of server-side logics and/or client-side logics to form Special Agnostic Conditions Logics. The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`."
          },
          "agnosticConditionsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSSERVERCOMPONENTS",
            "value": "Lineal Server Components are to be paired as server-side components with client-side components to form Special Agnostic Conditions Components. The server-side component is always the first assigned. The exported component's name should be in PascalCase, like `ReactComponent`."
          },
          "agnosticConditionsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSCLIENTCOMPONENTS",
            "value": "Lineal Client Components are to be paired as client-side components with server-side components to form Special Agnostic Conditions Components. The client-side component is always the last assigned. The exported component's name should be in PascalCase, like `ReactComponent`."
          },
          "agnosticConditionsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components can take the place of server-side components and/or client-side components to form Special Agnostic Conditions Components. The exported component's name should be in PascalCase, like `ReactComponent`."
          },
          "agnosticConditionsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSSERVERFUNCTIONS",
            "value": "Special Server Functions do not have one-to-one behavioral equivalents for the client that would satisfy Special Agnostic Conditions Modules."
          },
          "agnosticConditionsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSCLIENTCONTEXTS",
            "value": "Special Client Contexts Components can be used as client-side arguments for Special Agnostic Conditions Components notably as counterparts to similar pass-through components selected as server-side arguments."
          },
          "agnosticConditionsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client."
          },
          "agnosticConditionsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICCONDITIONSAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          },
          "agnosticStrategiesServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESSERVERLOGICS",
            "value": "Prime Server Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESCLIENTLOGICS",
            "value": "Prime Client Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICLOGICS",
            "value": "Prime Agnostic Logics Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESSERVERCOMPONENTS",
            "value": "Lineal Server Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESCLIENTCOMPONENTS",
            "value": "Lineal Client Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICCOMPONENTS",
            "value": "Lineal Agnostic Components Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESSERVERFUNCTIONS",
            "value": "Special Server Functions Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESCLIENTCONTEXTS",
            "value": "Special Client Contexts Modules are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly."
          },
          "agnosticStrategiesAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICCONDITIONS",
            "value": "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client."
          },
          "agnosticStrategiesAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#RATIONALES#AGNOSTICSTRATEGIESAGNOSTICSTRATEGIES",
            "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
          }
        },
        "tsExtensionsMessages": {
          "useServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USESERVERLOGICS",
            "value": "In this context, Prime Server Logics Modules must not have React JSX extensions (like `.tsx`)."
          },
          "useClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USECLIENTLOGICS",
            "value": "In this context, Prime Client Logics Modules must not have React JSX extensions (like `.tsx`)."
          },
          "useAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICLOGICS",
            "value": "In this context, Prime Agnostic Logics Modules must not have React JSX extensions (like `.tsx`)."
          },
          "useServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USESERVERCOMPONENTS",
            "value": "In this context, Lineal Server Components Modules must have React JSX extensions (such as `.tsx`)."
          },
          "useClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USECLIENTCOMPONENTS",
            "value": "In this context, Lineal Client Components Modules must have React JSX extensions (such as `.tsx`)."
          },
          "useAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICCOMPONENTS",
            "value": "In this context, Lineal Agnostic Components Modules must have React JSX extensions (such as `.tsx`)."
          },
          "useServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USESERVERFUNCTIONS",
            "value": "In this context, Special Server Functions Modules must not have React JSX extensions (like `.tsx`)."
          },
          "useClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USECLIENTCONTEXTS",
            "value": "In this context, Special Client Contexts Modules must have React JSX extensions (such as `.tsx`)."
          },
          "useAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICCONDITIONS",
            "value": "In this context, Special Agnostic Conditions Modules must have React JSX extensions (such as `.tsx`)."
          },
          "useAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#TSEXTENSIONSMESSAGES#USEAGNOSTICSTRATEGIES",
            "value": "In this context, Special Agnostic Strategies Modules must have React JSX extensions (such as `.tsx`)."
          }
        },
        "reactDirectivesMessages": {
          "useServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USESERVERLOGICS",
            "value": "In this context, Prime Server Logics Modules must have no React directive."
          },
          "useClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USECLIENTLOGICS",
            "value": "In this context, Prime Client Logics Modules must have the `\"use client\"` React directive."
          },
          "useAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICLOGICS",
            "value": "In this context, Prime Agnostic Logics Modules must have the `\"use agnostic\"` React directive."
          },
          "useServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USESERVERCOMPONENTS",
            "value": "In this context, Lineal Server Components Modules must have no React directive."
          },
          "useClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USECLIENTCOMPONENTS",
            "value": "In this context, Lineal Client Components Modules must have the `\"use client\"` React directive."
          },
          "useAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICCOMPONENTS",
            "value": "In this context, Lineal Agnostic Components Modules must have the `\"use agnostic\"` React directive."
          },
          "useServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USESERVERFUNCTIONS",
            "value": "In this context, Special Server Functions Modules must have the `\"use server\"` React directive."
          },
          "useClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USECLIENTCONTEXTS",
            "value": "In this context, Special Client Contexts Modules must have the `\"use client\"` React directive."
          },
          "useAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICCONDITIONS",
            "value": "In this context, Special Agnostic Conditions Modules must have no React directive."
          },
          "useAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#REACTDIRECTIVESMESSAGES#USEAGNOSTICSTRATEGIES",
            "value": "In this context, Special Agnostic Strategies Modules must have no React directive."
          }
        },
        "dissimilarExportMessages": {
          "serverLogicsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSCLIENTLOGICS",
            "value": "In this context, `'use server logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICLOGICS",
            "value": "In this context, `'use server logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSSERVERCOMPONENTS",
            "value": "In this context, `'use server logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSCLIENTCOMPONENTS",
            "value": "In this context, `'use server logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICCOMPONENTS",
            "value": "In this context, `'use server logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSSERVERFUNCTIONS",
            "value": "In this context, `'use server logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSCLIENTCONTEXTS",
            "value": "In this context, `'use server logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICCONDITIONS",
            "value": "In this context, `'use server logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "serverLogicsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERLOGICSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use server logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSSERVERLOGICS",
            "value": "In this context, `'use client logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICLOGICS",
            "value": "In this context, `'use client logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSSERVERCOMPONENTS",
            "value": "In this context, `'use client logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSCLIENTCOMPONENTS",
            "value": "In this context, `'use client logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICCOMPONENTS",
            "value": "In this context, `'use client logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSSERVERFUNCTIONS",
            "value": "In this context, `'use client logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSCLIENTCONTEXTS",
            "value": "In this context, `'use client logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICCONDITIONS",
            "value": "In this context, `'use client logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "clientLogicsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTLOGICSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use client logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSSERVERLOGICS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSCLIENTLOGICS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSSERVERCOMPONENTS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSCLIENTCOMPONENTS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSAGNOSTICCOMPONENTS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSSERVERFUNCTIONS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSCLIENTCONTEXTS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSAGNOSTICCONDITIONS",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "agnosticLogicsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICLOGICSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
          },
          "clientComponentsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSSERVERLOGICS",
            "value": "In this context, `'use client components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSCLIENTLOGICS",
            "value": "In this context, `'use client components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICLOGICS",
            "value": "In this context, `'use client components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSSERVERCOMPONENTS",
            "value": "In this context, `'use client components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICCOMPONENTS",
            "value": "In this context, `'use client components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSSERVERFUNCTIONS",
            "value": "In this context, `'use client components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSCLIENTCONTEXTS",
            "value": "In this context, `'use client components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICCONDITIONS",
            "value": "In this context, `'use client components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "clientComponentsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCOMPONENTSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use client components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSSERVERLOGICS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSCLIENTLOGICS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSAGNOSTICLOGICS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSSERVERCOMPONENTS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSCLIENTCOMPONENTS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSSERVERFUNCTIONS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSCLIENTCONTEXTS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS",
            "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "agnosticComponentsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSSERVERLOGICS",
            "value": "In this context, `'use server components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSCLIENTLOGICS",
            "value": "In this context, `'use server components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICLOGICS",
            "value": "In this context, `'use server components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSCLIENTCOMPONENTS",
            "value": "In this context, `'use server components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICCOMPONENTS",
            "value": "In this context, `'use server components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSSERVERFUNCTIONS",
            "value": "In this context, `'use server components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSCLIENTCONTEXTS",
            "value": "In this context, `'use server components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICCONDITIONS",
            "value": "In this context, `'use server components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverComponentsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERCOMPONENTSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use server components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSSERVERLOGICS",
            "value": "In this context, `'use server functions'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSCLIENTLOGICS",
            "value": "In this context, `'use server functions'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICLOGICS",
            "value": "In this context, `'use server functions'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSSERVERCOMPONENTS",
            "value": "In this context, `'use server functions'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSCLIENTCOMPONENTS",
            "value": "In this context, `'use server functions'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICCOMPONENTS",
            "value": "In this context, `'use server functions'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsClientContexts": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSCLIENTCONTEXTS",
            "value": "In this context, `'use server functions'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICCONDITIONS",
            "value": "In this context, `'use server functions'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
          },
          "serverFunctionsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#SERVERFUNCTIONSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsServerLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSSERVERLOGICS",
            "value": "In this context, `'use client contexts'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsClientLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSCLIENTLOGICS",
            "value": "In this context, `'use client contexts'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsAgnosticLogics": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICLOGICS",
            "value": "In this context, `'use client contexts'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsServerComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSSERVERCOMPONENTS",
            "value": "In this context, `'use client contexts'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsClientComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSCLIENTCOMPONENTS",
            "value": "In this context, `'use client contexts'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsAgnosticComponents": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICCOMPONENTS",
            "value": "In this context, `'use client contexts'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsServerFunctions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSSERVERFUNCTIONS",
            "value": "In this context, `'use client contexts'` from the current module and `'use server functions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsAgnosticConditions": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICCONDITIONS",
            "value": "In this context, `'use client contexts'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          },
          "clientContextsAgnosticStrategies": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DISSIMILAREXPORTMESSAGES#CLIENTCONTEXTSAGNOSTICSTRATEGIES",
            "value": "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
          }
        }
      },
      "_PrimeEnvironmentLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_PRIMEENVIRONMENTLOGICS",
        "value": "Prime Environment Logics"
      },
      "_PrimeEnvironmentLogicsModule": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_PRIMEENVIRONMENTLOGICSMODULE",
        "value": "Prime Environment Logics Module"
      },
      "_LinealEnvironmentComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_LINEALENVIRONMENTCOMPONENTS",
        "value": "Lineal Environment Components"
      },
      "_LinealEnvironmentComponentsModule": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_LINEALENVIRONMENTCOMPONENTSMODULE",
        "value": "Lineal Environment Components Module"
      },
      "_SpecialEnvironmentDynamics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_SPECIALENVIRONMENTDYNAMICS",
        "value": "Special Environment Dynamics"
      },
      "_SpecialEnvironmentDynamicsModule": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_SPECIALENVIRONMENTDYNAMICSMODULE",
        "value": "Special Environment Dynamics Module"
      },
      "canComposeOneAnother": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANCOMPOSEONEANOTHER",
        "value": "can compose with one another"
      },
      "shouldNeverServer": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVERSERVER",
        "value": "should never leak to the server"
      },
      "shouldNeverClient": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVERCLIENT",
        "value": "should never leak to the client"
      },
      "shouldNever": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDNEVER",
        "value": "should never leak to the"
      },
      "runServerLikeClient": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNSERVERLIKECLIENT",
        "value": "can run safely on the server just like they can on the client"
      },
      "runClientLikeServer": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNCLIENTLIKESERVER",
        "value": "can run safely on the client just like they can on the server"
      },
      "areOKWith": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#AREOKWITH",
        "value": "are OK to be composed with"
      },
      "asLongAsThe": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#ASLONGASTHE",
        "value": "as long as the importing"
      },
      "notExportComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#NOTEXPORTCOMPONENTS",
        "value": "by convention, does not export React components"
      },
      "cannotOnServer": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONSERVER",
        "value": "cannot be tinkered with on the server"
      },
      "cannotOnClient": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONCLIENT",
        "value": "cannot be tinkered with on the client"
      },
      "cannotOn": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTON",
        "value": "cannot be tinkered with on"
      },
      "asIfLinealThemselves": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#ASIFLINEALTHEMSELVES",
        "value": "as if they were Lineal Agnostic Components and/or Prime Agnostic Logics themselves"
      },
      "cannotServerAndClient": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTSERVERANDCLIENT",
        "value": "cannot run on both the server and the client"
      },
      "cannotClientAndServer": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTCLIENTANDSERVER",
        "value": "cannot run on both the client and the server"
      },
      "cannotOnServerAndClient": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONSERVERANDCLIENT",
        "value": "cannot be tinkered with on both the server and the client"
      },
      "cannotOnClientAndServer": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANNOTONCLIENTANDSERVER",
        "value": "cannot be tinkered with on both the client and the server"
      },
      "bothServerAndClient": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#BOTHSERVERANDCLIENT",
        "value": "both the server and the client"
      },
      "bothClientAndServer": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#BOTHCLIENTANDSERVER",
        "value": "both the client and the server"
      },
      "beingFromServer": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGFROMSERVER",
        "value": "being from the server"
      },
      "beingFromClient": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGFROMCLIENT",
        "value": "being from the client"
      },
      "beingAgnostic": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#BEINGAGNOSTIC",
        "value": "being agnostic-environment logic"
      },
      "canSupport": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANSUPPORT",
        "value": "can safely support"
      },
      "canBeNestedInside": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#CANBENESTEDINSIDE",
        "value": "can be nested inside"
      },
      "toClientBoundaries": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TOCLIENTBOUNDARIES",
        "value": "to create client boundaries"
      },
      "arentAllowed": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#ARENTALLOWED",
        "value": "aren't allowed because"
      },
      "noReactComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#NOREACTCOMPONENTS",
        "value": "have no business working with React Components"
      },
      "exportedUtilize": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#EXPORTEDUTILIZE",
        "value": "The exported logic's name should be prefixed by `utilize-`, like `utilizeUtility`."
      },
      "exportedPascalCase": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#EXPORTEDPASCALCASE",
        "value": "The exported component's name should be in PascalCase, like `ReactComponent`."
      },
      "areAllowed": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#AREALLOWED",
        "value": "are allowed because"
      },
      "agnosticComponentsCanAnyLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCOMPONENTSCANANYLOGICS",
        "value": "Lineal Agnostic Components are OK to be composed with Prime Environment Logics of any environment agnostically, as long as the importing Prime Environment Logics Module, by convention, does not export React components."
      },
      "serverFunctionsNoComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SERVERFUNCTIONSNOCOMPONENTS",
        "value": "aren't allowed because Special Server Functions have no business working with React Components"
      },
      "agnosticConditionsInvalid": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICCONDITIONSINVALID",
        "value": "Special Agnostic Conditions Modules cannot be imported on the Abstract Agnostic Environment, only and strictly on the Concrete Environments that are the server and the client."
      },
      "agnosticStrategiesInvalid": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#AGNOSTICSTRATEGIESINVALID",
        "value": "Special Agnostic Strategies Modules cannot be imported by any of the commented modules since they must be imported via the strategized files they generate instead."
      },
      "validForAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#VALIDFORAGNOSTICSTRATEGIES",
        "value": "are allowed because Special Agnostic Strategies Modules can import all commented modules except Special Agnostic Conditions Modules, which cannot be imported on the Abstract Agnostic Environment, and Special Agnostic Strategies Modules themselves, since as file generators they must not be imported directly"
      },
      "plugin": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PLUGIN",
        "value": "plugin"
      },
      "rule": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RULE",
        "value": "rule"
      },
      "mustHave": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTHAVE",
        "value": "must have"
      },
      "mustNotHave": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTNOTHAVE",
        "value": "must not have"
      },
      "incompatibleCombination": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#INCOMPATIBLECOMBINATION",
        "value": "The commented directive could not pass validation due to an incompatible combination with its"
      },
      "_theKindIs": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_THEKINDIS",
        "value": "The kind of the current module is"
      },
      "thatOfTheModuleOfThe": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#THATOFTHEMODULEOFTHE",
        "value": "that of the module of the"
      },
      "highlightedHere": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#HIGHLIGHTEDHERE",
        "value": "highlighted here"
      },
      "_inThisContext": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_INTHISCONTEXT",
        "value": "In this context"
      },
      "tsExtension": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSION",
        "value": "TypeScript extension"
      },
      "tsExtensionFailedMessageIdB": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDB",
        "value": "In this context,"
      },
      "tsExtensionFailedMessageIdC1": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDC1",
        "value": "must not have React JSX extensions (like `.tsx`)."
      },
      "tsExtensionFailedMessageIdC2": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TSEXTENSIONFAILEDMESSAGEIDC2",
        "value": "must have React JSX extensions (such as `.tsx`)."
      },
      "reactDirective": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVE",
        "value": "React directive"
      },
      "reactDirectiveFailedMessageIdB": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDB",
        "value": "In this context,"
      },
      "reactDirectiveFailedMessageIdC1": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC1",
        "value": "must have the `\"use server\"` React directive."
      },
      "reactDirectiveFailedMessageIdC2": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC2",
        "value": "must have the `\"use client\"` React directive."
      },
      "reactDirectiveFailedMessageIdC3": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC3",
        "value": "must have the `\"use agnostic\"` React directive."
      },
      "reactDirectiveFailedMessageIdC4": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#REACTDIRECTIVEFAILEDMESSAGEIDC4",
        "value": "must have no React directive."
      },
      "blockedImportMessageIdB": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#BLOCKEDIMPORTMESSAGEIDB",
        "value": "In this context,"
      },
      "dissimilarExportMessageIdB": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDB",
        "value": "In this context,"
      },
      "dissimilarExportMessageIdC": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDC",
        "value": "from the current module and"
      },
      "dissimilarExportMessageIdD": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDD",
        "value": "from the module of the re-export need to be same."
      },
      "dissimilarExportMessageIdE": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDE",
        "value": "can only re-export from modules of the same kind."
      },
      "dissimilarExport": {
        "serverLogicsClientLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSCLIENTLOGICS",
          "value": "In this context, `'use server logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsAgnosticLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICLOGICS",
          "value": "In this context, `'use server logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsServerComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSSERVERCOMPONENTS",
          "value": "In this context, `'use server logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsClientComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSCLIENTCOMPONENTS",
          "value": "In this context, `'use server logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsAgnosticComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICCOMPONENTS",
          "value": "In this context, `'use server logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsServerFunctions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSSERVERFUNCTIONS",
          "value": "In this context, `'use server logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsClientContexts": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSCLIENTCONTEXTS",
          "value": "In this context, `'use server logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICCONDITIONS",
          "value": "In this context, `'use server logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "serverLogicsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERLOGICSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use server logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsServerLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSSERVERLOGICS",
          "value": "In this context, `'use client logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsAgnosticLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICLOGICS",
          "value": "In this context, `'use client logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsServerComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSSERVERCOMPONENTS",
          "value": "In this context, `'use client logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsClientComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSCLIENTCOMPONENTS",
          "value": "In this context, `'use client logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsAgnosticComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICCOMPONENTS",
          "value": "In this context, `'use client logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsServerFunctions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSSERVERFUNCTIONS",
          "value": "In this context, `'use client logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsClientContexts": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSCLIENTCONTEXTS",
          "value": "In this context, `'use client logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICCONDITIONS",
          "value": "In this context, `'use client logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "clientLogicsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTLOGICSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use client logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsServerLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERLOGICS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsClientLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTLOGICS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsServerComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERCOMPONENTS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsClientComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTCOMPONENTS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsAgnosticComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICCOMPONENTS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsServerFunctions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSSERVERFUNCTIONS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsClientContexts": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSCLIENTCONTEXTS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICCONDITIONS",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "agnosticLogicsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICLOGICSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
        },
        "serverComponentsServerLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSSERVERLOGICS",
          "value": "In this context, `'use server components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsClientLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTLOGICS",
          "value": "In this context, `'use server components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsAgnosticLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICLOGICS",
          "value": "In this context, `'use server components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsClientComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTCOMPONENTS",
          "value": "In this context, `'use server components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsAgnosticComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICCOMPONENTS",
          "value": "In this context, `'use server components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsServerFunctions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSSERVERFUNCTIONS",
          "value": "In this context, `'use server components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsClientContexts": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSCLIENTCONTEXTS",
          "value": "In this context, `'use server components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICCONDITIONS",
          "value": "In this context, `'use server components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "serverComponentsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERCOMPONENTSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use server components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsServerLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERLOGICS",
          "value": "In this context, `'use client components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsClientLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSCLIENTLOGICS",
          "value": "In this context, `'use client components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsAgnosticLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICLOGICS",
          "value": "In this context, `'use client components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsServerComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERCOMPONENTS",
          "value": "In this context, `'use client components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsAgnosticComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICCOMPONENTS",
          "value": "In this context, `'use client components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsServerFunctions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSSERVERFUNCTIONS",
          "value": "In this context, `'use client components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsClientContexts": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSCLIENTCONTEXTS",
          "value": "In this context, `'use client components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICCONDITIONS",
          "value": "In this context, `'use client components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "clientComponentsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCOMPONENTSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use client components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsServerLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERLOGICS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsClientLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTLOGICS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsAgnosticLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICLOGICS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsServerComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERCOMPONENTS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsClientComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTCOMPONENTS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsServerFunctions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSSERVERFUNCTIONS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsClientContexts": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSCLIENTCONTEXTS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICCONDITIONS",
          "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "agnosticComponentsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#AGNOSTICCOMPONENTSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsServerLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSSERVERLOGICS",
          "value": "In this context, `'use server functions'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsClientLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTLOGICS",
          "value": "In this context, `'use server functions'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsAgnosticLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICLOGICS",
          "value": "In this context, `'use server functions'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsServerComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSSERVERCOMPONENTS",
          "value": "In this context, `'use server functions'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsClientComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTCOMPONENTS",
          "value": "In this context, `'use server functions'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsAgnosticComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICCOMPONENTS",
          "value": "In this context, `'use server functions'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsClientContexts": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSCLIENTCONTEXTS",
          "value": "In this context, `'use server functions'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICCONDITIONS",
          "value": "In this context, `'use server functions'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "serverFunctionsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#SERVERFUNCTIONSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use server functions'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
        },
        "clientContextsServerLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERLOGICS",
          "value": "In this context, `'use client contexts'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsClientLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSCLIENTLOGICS",
          "value": "In this context, `'use client contexts'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsAgnosticLogics": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICLOGICS",
          "value": "In this context, `'use client contexts'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsServerComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERCOMPONENTS",
          "value": "In this context, `'use client contexts'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsClientComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSCLIENTCOMPONENTS",
          "value": "In this context, `'use client contexts'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsAgnosticComponents": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICCOMPONENTS",
          "value": "In this context, `'use client contexts'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsServerFunctions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSSERVERFUNCTIONS",
          "value": "In this context, `'use client contexts'` from the current module and `'use server functions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsAgnosticConditions": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICCONDITIONS",
          "value": "In this context, `'use client contexts'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        },
        "clientContextsAgnosticStrategies": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORT#CLIENTCONTEXTSAGNOSTICSTRATEGIES",
          "value": "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
        }
      },
      "dissimilarExportServerLogicsClientLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSCLIENTLOGICS",
        "value": "In this context, `'use server logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsAgnosticLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICLOGICS",
        "value": "In this context, `'use server logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsServerComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSSERVERCOMPONENTS",
        "value": "In this context, `'use server logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsClientComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSCLIENTCOMPONENTS",
        "value": "In this context, `'use server logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsAgnosticComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICCOMPONENTS",
        "value": "In this context, `'use server logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsServerFunctions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSSERVERFUNCTIONS",
        "value": "In this context, `'use server logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsClientContexts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSCLIENTCONTEXTS",
        "value": "In this context, `'use server logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICCONDITIONS",
        "value": "In this context, `'use server logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerLogicsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERLOGICSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use server logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Server Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsServerLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSSERVERLOGICS",
        "value": "In this context, `'use client logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsAgnosticLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICLOGICS",
        "value": "In this context, `'use client logics'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsServerComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSSERVERCOMPONENTS",
        "value": "In this context, `'use client logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsClientComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSCLIENTCOMPONENTS",
        "value": "In this context, `'use client logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsAgnosticComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICCOMPONENTS",
        "value": "In this context, `'use client logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsServerFunctions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSSERVERFUNCTIONS",
        "value": "In this context, `'use client logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsClientContexts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSCLIENTCONTEXTS",
        "value": "In this context, `'use client logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICCONDITIONS",
        "value": "In this context, `'use client logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientLogicsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTLOGICSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use client logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Client Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsServerLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSSERVERLOGICS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use server logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsClientLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSCLIENTLOGICS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use client logics'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsServerComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSSERVERCOMPONENTS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use server components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsClientComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSCLIENTCOMPONENTS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use client components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsAgnosticComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSAGNOSTICCOMPONENTS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsServerFunctions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSSERVERFUNCTIONS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use server functions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsClientContexts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSCLIENTCONTEXTS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSAGNOSTICCONDITIONS",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticLogicsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICLOGICSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use agnostic logics'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Prime Agnostic Logics Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsServerLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSSERVERLOGICS",
        "value": "In this context, `'use client components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsClientLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSCLIENTLOGICS",
        "value": "In this context, `'use client components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsAgnosticLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICLOGICS",
        "value": "In this context, `'use client components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsServerComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSSERVERCOMPONENTS",
        "value": "In this context, `'use client components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsAgnosticComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICCOMPONENTS",
        "value": "In this context, `'use client components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsServerFunctions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSSERVERFUNCTIONS",
        "value": "In this context, `'use client components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsClientContexts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSCLIENTCONTEXTS",
        "value": "In this context, `'use client components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICCONDITIONS",
        "value": "In this context, `'use client components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientComponentsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCOMPONENTSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use client components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Client Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsServerLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSSERVERLOGICS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsClientLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSCLIENTLOGICS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsAgnosticLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSAGNOSTICLOGICS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsServerComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSSERVERCOMPONENTS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use server components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsClientComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSCLIENTCOMPONENTS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsServerFunctions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSSERVERFUNCTIONS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsClientContexts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSCLIENTCONTEXTS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSAGNOSTICCONDITIONS",
        "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportAgnosticComponentsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTAGNOSTICCOMPONENTSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use agnostic components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Agnostic Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsServerLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSSERVERLOGICS",
        "value": "In this context, `'use server components'` from the current module and `'use server logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsClientLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSCLIENTLOGICS",
        "value": "In this context, `'use server components'` from the current module and `'use client logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsAgnosticLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICLOGICS",
        "value": "In this context, `'use server components'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsClientComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSCLIENTCOMPONENTS",
        "value": "In this context, `'use server components'` from the current module and `'use client components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsAgnosticComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICCOMPONENTS",
        "value": "In this context, `'use server components'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsServerFunctions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSSERVERFUNCTIONS",
        "value": "In this context, `'use server components'` from the current module and `'use server functions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsClientContexts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSCLIENTCONTEXTS",
        "value": "In this context, `'use server components'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICCONDITIONS",
        "value": "In this context, `'use server components'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerComponentsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERCOMPONENTSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use server components'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Lineal Server Components Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsServerLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSSERVERLOGICS",
        "value": "In this context, `'use server functions'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsClientLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSCLIENTLOGICS",
        "value": "In this context, `'use server functions'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsAgnosticLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICLOGICS",
        "value": "In this context, `'use server functions'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsServerComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSSERVERCOMPONENTS",
        "value": "In this context, `'use server functions'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsClientComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSCLIENTCOMPONENTS",
        "value": "In this context, `'use server functions'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsAgnosticComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICCOMPONENTS",
        "value": "In this context, `'use server functions'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsClientContexts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSCLIENTCONTEXTS",
        "value": "In this context, `'use server functions'` from the current module and `'use client contexts'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICCONDITIONS",
        "value": "In this context, `'use server functions'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Server Functions Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportServerFunctionsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTSERVERFUNCTIONSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsServerLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSSERVERLOGICS",
        "value": "In this context, `'use client contexts'` from the current module and `'use server logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsClientLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSCLIENTLOGICS",
        "value": "In this context, `'use client contexts'` from the current module and `'use client logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsAgnosticLogics": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICLOGICS",
        "value": "In this context, `'use client contexts'` from the current module and `'use agnostic logics'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsServerComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSSERVERCOMPONENTS",
        "value": "In this context, `'use client contexts'` from the current module and `'use server components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsClientComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSCLIENTCOMPONENTS",
        "value": "In this context, `'use client contexts'` from the current module and `'use client components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsAgnosticComponents": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICCOMPONENTS",
        "value": "In this context, `'use client contexts'` from the current module and `'use agnostic components'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsServerFunctions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSSERVERFUNCTIONS",
        "value": "In this context, `'use client contexts'` from the current module and `'use server functions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsAgnosticConditions": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICCONDITIONS",
        "value": "In this context, `'use client contexts'` from the current module and `'use agnostic conditions'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      },
      "dissimilarExportClientContextsAgnosticStrategies": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTCLIENTCONTEXTSAGNOSTICSTRATEGIES",
        "value": "In this context, `'use client contexts'` from the current module and `'use agnostic strategies'` from the module of the re-export need to be same. Special Client Contexts Modules can only re-export from modules of the same kind."
      }
    },
    "sharedVariables": {
      "public": {
        "commentedDirectives": {
          "useServerLogics": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERLOGICS",
            "value": "use server logics"
          },
          "useClientLogics": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTLOGICS",
            "value": "use client logics"
          },
          "useAgnosticLogics": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS",
            "value": "use agnostic logics"
          },
          "useServerComponents": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS",
            "value": "use server components"
          },
          "useClientComponents": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS",
            "value": "use client components"
          },
          "useAgnosticComponents": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS",
            "value": "use agnostic components"
          },
          "useServerFunctions": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS",
            "value": "use server functions"
          },
          "useClientContexts": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS",
            "value": "use client contexts"
          },
          "useAgnosticConditions": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS",
            "value": "use agnostic conditions"
          },
          "useAgnosticStrategies": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES",
            "value": "use agnostic strategies"
          }
        },
        "reactDirectives": {
          "useServer": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USESERVER",
            "value": "use server"
          },
          "useClient": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USECLIENT",
            "value": "use client"
          },
          "useAgnostic": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USEAGNOSTIC",
            "value": "use agnostic"
          }
        }
      }
    }
  },
  "fr": {
    "tsDoc": {
      "src": {
        "eslint": {
          "public": {
            "consts": {
              "names": {
                "plugins": {
                  "dfaReadonly": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY",
                    "value": "dfa-readonly-plugin"
                  }
                },
                "rules": {
                  "importRules": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES",
                    "value": "import-rules-rule"
                  }
                }
              },
              "descriptions": {
                "plugins": {
                  "dfaReadonly": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY",
                    "value": "Le plugin ESLint au cœur de DFA Readonly, alimentant la config DFA Readonly à travers son unique `import-rules-rule` validant les imports inter-environnements sous l'architecture full-stack React."
                  }
                },
                "configs": {
                  "dfaReadonly": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY",
                    "value": "La config ESLint qui applique les règles d'import de l'Architecture à priorité directive (DFA) à travers votre projet. Ajoutez-la au tableau de configs de votre flat config ESLint en tant qu'élément additionnel en destructurant son object `{ ...dfaReadonlyConfig }`, puis adaptez les clés de l'objet destructuré comme bon vous semble. (Les exports `dfaReadonlyPluginName` et `importRulesRuleName` sont là pour vous aider.)"
                  }
                },
                "_theRulesAre": {
                  "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE",
                  "value": "Les règles sont"
                },
                "rules": {
                  "importRules": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES",
                    "value": "Applique les règles d'import de l'Architecture à priorité directive en se basant sur la directive commentée du fichier qui importe et sur les directives commentées des fichiers qu'il importe et/ou ré-exporte."
                  }
                },
                "_theMessagesAre": {
                  "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE",
                  "value": "Les messages sont"
                },
                "messages": {
                  "tsExtensionFailedA": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#TSEXTENSIONFAILEDA",
                    "value": "La directive commentée n'a pu être validée à cause d'une incompatibilité avec son extension TypeScript."
                  },
                  "reactDirectiveFailedA": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#REACTDIRECTIVEFAILEDA",
                    "value": "La directive commentée n'a pu être validée à cause d'une incompatibilité avec sa directive React."
                  },
                  "blockedImportA": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#BLOCKEDIMPORTA",
                    "value": "Le genre du module courant est incompatible avec celui du module importé ou re-exporté ici présent."
                  },
                  "dissimilarExportA": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#MESSAGES#DISSIMILAREXPORTA",
                    "value": "Le genre du module courant est différent de celui du module re-exporté ici présent."
                  }
                }
              },
              "ids": {
                "messages": {
                  "tsExtensionFailed": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED",
                    "value": "tsExtensionFailedMessageId"
                  },
                  "reactDirectiveFailed": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED",
                    "value": "reactDirectiveFailedMessageId"
                  },
                  "blockedImport": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT",
                    "value": "blockedImportMessageId"
                  },
                  "dissimilarExport": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT",
                    "value": "dissimilarExportMessageId"
                  }
                },
                "data": {
                  "tsExtensionFailed": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED",
                    "value": "tsExtensionFailedDataId"
                  },
                  "reactDirectiveFailed": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED",
                    "value": "reactDirectiveFailedDataId"
                  },
                  "blockedImport": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT",
                    "value": "blockedImportDataId"
                  },
                  "dissimilarExport": {
                    "key": "FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT",
                    "value": "dissimilarExportDataId"
                  }
                }
              }
            }
          }
        }
      }
    },
    "templateFunctions": {},
    "composedVariablesExclusives": {
      "words": {},
      "phrases": {},
      "runtimeVariables": {}
    },
    "sharedVariables": {
      "public": {
        "commentedDirectives": {
          "useServerLogics": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERLOGICS",
            "value": "use server logics"
          },
          "useClientLogics": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTLOGICS",
            "value": "use client logics"
          },
          "useAgnosticLogics": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICLOGICS",
            "value": "use agnostic logics"
          },
          "useServerComponents": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERCOMPONENTS",
            "value": "use server components"
          },
          "useClientComponents": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCOMPONENTS",
            "value": "use client components"
          },
          "useAgnosticComponents": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCOMPONENTS",
            "value": "use agnostic components"
          },
          "useServerFunctions": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USESERVERFUNCTIONS",
            "value": "use server functions"
          },
          "useClientContexts": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USECLIENTCONTEXTS",
            "value": "use client contexts"
          },
          "useAgnosticConditions": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICCONDITIONS",
            "value": "use agnostic conditions"
          },
          "useAgnosticStrategies": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#COMMENTEDDIRECTIVES#USEAGNOSTICSTRATEGIES",
            "value": "use agnostic strategies"
          }
        },
        "reactDirectives": {
          "useServer": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USESERVER",
            "value": "use server"
          },
          "useClient": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USECLIENT",
            "value": "use client"
          },
          "useAgnostic": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#REACTDIRECTIVES#USEAGNOSTIC",
            "value": "use agnostic"
          }
        }
      }
    }
  }
})