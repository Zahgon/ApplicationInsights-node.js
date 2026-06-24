// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import * as fs from "fs";
import * as path from "path";
import { promisify } from "util";

export const statAsync = promisify(fs.stat);
export const lstatAsync = promisify(fs.lstat);
export const mkdirAsync = promisify(fs.mkdir);
export const accessAsync = promisify(fs.access);
export const appendFileAsync = promisify(fs.appendFile);
export const writeFileAsync = promisify(fs.writeFile);
export const readFileAsync = promisify(fs.readFile);
export const readdirAsync = promisify(fs.readdir);
export const unlinkAsync = promisify(fs.unlink);

/**
 * Validate directory exists.
 */
export const confirmDirExists = async (directory: string): Promise<void> => {
    throw new Error("STUB");
};

/**
 * Computes the size (in bytes) of all files in a directory at the root level. Asynchronously.
 */
export const getShallowDirectorySize = async (directory: string): Promise<number> => {
    throw new Error("STUB");
};

/**
 * Computes the size (in bytes) of all files in a directory at the root level. Synchronously.
 */
export const getShallowDirectorySizeSync = (directory: string): number => {
    throw new Error("STUB");
};

/**
 * Computes the size (in bytes) of a file asynchronously.
 */
export const getShallowFileSize = async (filePath: string): Promise<number> => {
    throw new Error("STUB");
};
