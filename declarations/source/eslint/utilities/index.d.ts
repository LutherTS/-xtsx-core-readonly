export declare const getTsExtensionFromFilename: (filename: string) => {
    readonly success: true;
    readonly extension: string;
    readonly isTypeScriptExtension: true;
} | {
    readonly success: false;
    readonly extension: string;
    readonly isTypeScriptExtension: false;
} | {
    readonly success: false;
    readonly extension: string;
    readonly isTypeScriptExtension: null;
};
