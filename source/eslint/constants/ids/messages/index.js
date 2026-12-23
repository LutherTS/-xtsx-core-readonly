import { messageIds } from "../../../../comment-variables/index.js";

/* rule messageIds */

// export const {
//   tsExtensionFailed: { value: tsExtensionFailedMessageId },
//   reactDirectiveFailed: { value: reactDirectiveFailedMessageId },
//   blockedImport: { value: blockedImportMessageId },
//   dissimilarExport: { value: dissimilarExportMessageId },
// } = messageIds;

const tsExtensionFailedMessageId = messageIds.tsExtensionFailed.value;
const reactDirectiveFailedMessageId = messageIds.reactDirectiveFailed.value;
const blockedImportMessageId = messageIds.blockedImport.value;
const dissimilarExportMessageId = messageIds.dissimilarExport.value;

export {
  tsExtensionFailedMessageId,
  reactDirectiveFailedMessageId,
  blockedImportMessageId,
  dissimilarExportMessageId,
};
