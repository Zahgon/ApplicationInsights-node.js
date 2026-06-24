// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import * as path from "path";
import * as fs from "fs";
import { makeStatusDirs, renameCurrentFile } from "./fileHelpers";
import { IAgentLogger } from "../../types";
import { Util } from "../../../shared/util";

export interface FileWriterOptions {
    append: boolean; // Overwrite or append on file write (false)
    deleteOnExit: boolean; // (true)
    sizeLimit: number; // (10 KB)
    renamePolicy: "rolling" | "overwrite" | "stop"; // What to do with file when it exceeds time/size limits
    chmod: number; // Linux only
}


export class FileWriter implements IAgentLogger {
    public callback = (_err: Error) => {
        throw new Error("STUB");
    };
    private _ready = false;
    private _options: FileWriterOptions;
    private static _fullpathsToDelete: string[] = [];
    private static _listenerAttached = false;
    private static DEFAULT_OPTIONS: FileWriterOptions = {
        append: false,
        deleteOnExit: true,
        sizeLimit: 10 * 1024,
        renamePolicy: "stop",
        chmod: 0o644 // rw/r/r
    }

    public static isNodeVersionCompatible() {
        throw new Error("STUB");
    }

    // leave at "keep at single file only", "write up to certain size limit", "clear old file on process startup"
    constructor(private _filepath: string, private _filename: string, options?: Partial<FileWriterOptions>) {
        throw new Error("STUB");
    }

    public log(message: any) {
        throw new Error("STUB");
    }

    private _appendFile(message: string) {
        throw new Error("STUB");
    }

    private _writeFile(message: string) {
        throw new Error("STUB");
    }

    private static _addCloseHandler() {
        throw new Error("STUB");
    }

    private _shouldRenameFile(callback?: (err: Error | null, shouldRename?: boolean) => void): void {
        throw new Error("STUB");
    }
}
