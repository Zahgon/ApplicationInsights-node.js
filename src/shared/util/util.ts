// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { diag } from "@opentelemetry/api";


export class Util {
    private static _instance: Util;
    private _listenerAttached = false;

    public isNodeExit = false;

    static getInstance() {
        throw new Error("STUB");
    }

    public constructor() {
        throw new Error("STUB");
    }

    /**
     * helper method to trim strings (IE8 does not implement String.prototype.trim)
     */
    public trim(str: string): string {
        throw new Error("STUB");
    }

    /**
     * Check if an object is of type Array
     */
    public isArray(obj: any): boolean {
        throw new Error("STUB");
    }

    /**
     * Check if an object is of type Error
     */
    public isError(obj: any): boolean {
        throw new Error("STUB");
    }

    public isPrimitive(input: any): boolean {
        throw new Error("STUB");
    }

    /**
     * Check if an object is of type Date
     */
    public isDate(obj: any): boolean {
        throw new Error("STUB");
    }

    /**
     * Convert milliseconds to Breeze expected time.
     * @internal
     */
    public msToTimeSpan(ms: number): string {
        throw new Error("STUB");
    }

    /**
     * Using JSON.stringify, by default Errors do not serialize to something useful:
     * Simplify a generic Node Error into a simpler map for customDimensions
     * Custom errors can still implement toJSON to override this functionality
     */
    protected extractError(err: Error): { message: string; code: string } {
        throw new Error("STUB");
    }

    public isDbDependency(dependencyType: string) {
        throw new Error("STUB");
    }

    /**
     * Returns string representation of an object suitable for diagnostics diag.
     */
    public dumpObj(object: any): string {
        throw new Error("STUB");
    }

    public stringify(payload: any) {
        throw new Error("STUB");
    }

    private _addCloseHandler() {
        throw new Error("STUB");
    }
}
