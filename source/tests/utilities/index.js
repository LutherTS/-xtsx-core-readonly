import fs from "fs";
import path from "path";

/**
 * @typedef {import("../../types/index.ts").ValidTestCase} ValidTestCase
 * @typedef {import("../../types/index.ts").InvalidTestCase} InvalidTestCase
 */

/* readFilesRecursively */

export const readFilesRecursively = (/** @type {string} */ folderPath) =>
  fs
    .readdirSync(folderPath, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile())
    .map((e) => path.join(e.parentPath, e.name));

/* readFilesRecursivelyValid */

export const readFilesRecursivelyValid = (/** @type {string} */ folderPath) => {
  const cwd = process.cwd();

  return readFilesRecursively(folderPath).map((name) => {
    const filename = path.join(cwd, name);

    return /** @satisfies {ValidTestCase} */ ({
      name,
      filename,
      code: fs.readFileSync(name, "utf8"),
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
