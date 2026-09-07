/* data */

export const frData = /** @type {const} */ ({
  tsDoc: {
    src: {
      eslint: {
        public: {
          consts: {
            names: {
              plugins: {
                dfaReadonly:
                  "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#NAMES#ESLINT#PLUGINS#DFAREADONLY" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#PLUGINS#DFAREADONLY */,
              },
              rules: {
                importRules:
                  "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#NAMES#ESLINT#RULES#IMPORTRULES" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES */,
              },
            },
            descriptions: {
              plugins: {
                dfaReadonly:
                  "Le plugin ESLint au cœur de DFA Readonly, alimentant la config DFA Readonly à travers son unique `$COMMENT#EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#NAMES#RULES#IMPORTRULES` validant les imports inter-environnements sous l'architecture full-stack React." /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#PLUGINS#DFAREADONLY */,
              },
              configs: {
                dfaReadonly:
                  "La config ESLint qui applique les règles d'import de l'Architecture à priorité directive (DFA) à travers votre projet. Ajoutez-la au tableau de configs de votre flat config ESLint en tant qu'élément additionnel en destructurant son object `{ ...dfaReadonlyConfig }`, puis adaptez les clés de l'objet destructuré comme bon vous semble. (Les exports `dfaReadonlyPluginName` et `importRulesRuleName` sont là pour vous aider.)" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#CONFIGS#DFAREADONLY */,
              },
              _theRulesAre:
                "Les règles sont" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THERULESARE */,
              rules: {
                importRules:
                  "Applique les règles d'import de l'Architecture à priorité directive en se basant sur la directive commentée du fichier qui importe et sur les directives commentées des fichiers qu'il importe et/ou ré-exporte." /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#RULES#IMPORTRULES */,
              },
              _theMessagesAre:
                "Les messages sont" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#DESCRIPTIONS#_THEMESSAGESARE */,
            },
            ids: {
              messages: {
                tsExtensionFailed:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILED */,
                tsExtensionFailedMessageIdA:
                  "La directive commentée n'a pu être validée à cause d'une incompatibilité avec son extension TypeScript." /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILEDMESSAGEIDA / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#TSEXTENSIONFAILEDMESSAGEIDA */,
                reactDirectiveFailed:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILED */,
                reactDirectiveFailedMessageIdA:
                  "La directive commentée n'a pu être validée à cause d'une incompatibilité avec sa directive React." /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILEDMESSAGEIDA / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#REACTDIRECTIVEFAILEDMESSAGEIDA */,
                blockedImport:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORT */,
                blockedImportMessageIdA:
                  "Le genre du module courant est incompatible avec celui du module importé ou re-exporté ici présent." /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORTMESSAGEIDA / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#BLOCKEDIMPORTMESSAGEIDA */,
                dissimilarExport:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORT */,
                dissimilarExportMessageIdA:
                  "Le genre du module courant est différent de celui du module re-exporté ici présent." /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORTMESSAGEIDA / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#MESSAGES#DISSIMILAREXPORTMESSAGEIDA */,
              },
              data: {
                tsExtensionFailed:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#TSEXTENSIONFAILED */,
                reactDirectiveFailed:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#REACTDIRECTIVEFAILED */,
                blockedImport:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#BLOCKEDIMPORT */,
                dissimilarExport:
                  "EN#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT" /* variations: $COMMENT#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT / core: $COMMENT#FR#TSDOC#SRC#ESLINT#PUBLIC#CONSTS#IDS#DATA#DISSIMILAREXPORT */,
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
            dfaReadonly:
              "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#NAMES#ESLINT#PLUGINS#DFAREADONLY" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#PLUGINS#DFAREADONLY / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#PLUGINS#DFAREADONLY */,
          },
          rules: {
            importRules:
              "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#NAMES#ESLINT#RULES#IMPORTRULES" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#RULES#IMPORTRULES / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#NAMES#ESLINT#RULES#IMPORTRULES */,
          },
        },
      },
    },
  },

  composedVariablesExclusives: {
    variables: {},
    arguments: {},
  },
});

/* manual composedVariablesExclusives */

export const frComposedVariablesExclusives = /** @type {const} */ ([]);
