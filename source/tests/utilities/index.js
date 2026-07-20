import fs from "fs";
import path from "path";

/**
 * @typedef {import("../../types/index.ts").ValidTestCase} ValidTestCase
 * @typedef {import("../../types/index.ts").InvalidTestCase} InvalidTestCase
 */

/* readFilesRecursively */

export const readFilesRecursively = (
  /** @type {string} */ folderPath,
  /** @type {string[]} */ allFiles = [],
) => {
  const relativeChildPaths = fs.readdirSync(folderPath);

  for (const relativeChildPath of relativeChildPaths) {
    const absoluteChildPath = path.join(folderPath, relativeChildPath);
    const stats = fs.statSync(absoluteChildPath);

    if (stats.isDirectory()) {
      readFilesRecursively(absoluteChildPath, allFiles);
    } else if (stats.isFile()) {
      allFiles.push(absoluteChildPath);
    }
  }

  return allFiles;
};

/* readFilesRecursivelyValid */

export const readFilesRecursivelyValid = (/** @type {string} */ folderPath) => {
  const cwd = process.cwd();

  return readFilesRecursively(folderPath).map((e) => {
    const filename = path.join(cwd, e);

    return /** @satisfies {ValidTestCase} */ ({
      name: e,
      filename,
      code: fs.readFileSync(e, "utf8"),
    });
  });
};

/* readFilesRecursivelyInvalid */

export const readFilesRecursivelyInvalid = (
  /** @type {string} */ folderPath,
  /** @type {string} */ messageId,
  /** @type {string} */ dataId,
  /** @type {Record<string, string>} */ invalidPaths_dataIdValues,
) => {
  const cwd = process.cwd();

  return readFilesRecursively(folderPath).map((name) => {
    const filename = path.join(cwd, name);
    const data = { [dataId]: invalidPaths_dataIdValues[name] };

    return /** @satisfies {InvalidTestCase} */ ({
      name,
      filename,
      code: fs.readFileSync(name, "utf8"),
      errors: [{ messageId, data }],
    });
  });
};
