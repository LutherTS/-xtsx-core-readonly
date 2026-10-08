export const enTemplateFunctions = {
  // #DISSIMILAREXPORT#
  dissimilarExport: {
    beforeComposed: (/** @type {string} */ string) => {
      const parts = string.split("§");
      const partA = parts[1];
      const partB = parts[2];
      const partC = parts[3];

      return /** @type {const} */ (
        `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDB \`'${partA}'\` $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDC \`'${partB}'\` $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDD ${partC}s $COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#DISSIMILAREXPORTMESSAGEIDE`
      );
    },
    afterComposed: (/** @type {string} */ string) => string,
  },
};
