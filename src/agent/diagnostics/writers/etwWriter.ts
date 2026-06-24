// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import * as fs from 'fs';
import * as path from 'path';
import { Util } from "../../../shared/util";
import { IAgentLogger } from "../../types";

export class EtwWriter implements IAgentLogger {
    private _etwModule: any;

    constructor() {
        throw new Error("STUB");
    }

    public log(message: string, optional?: string[]) {
        throw new Error("STUB");
    }

    public error(message: string, optional?: string[]) {
        throw new Error("STUB");
    }

    private _loadEtwModule(nodeMajVer: number){
        throw new Error("STUB");
    }
}
