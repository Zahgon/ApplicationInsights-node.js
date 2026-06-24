// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { IDiagnosticLog } from "../types";
import { BaseDiagnosticLogger } from "./baseDiagnosticLogger";
import { EtwWriter } from "./writers/etwWriter";


export class EtwDiagnosticLogger extends BaseDiagnosticLogger {

    constructor(instrumentationKey: string) {
        super(instrumentationKey);
        this._agentLogger = new EtwWriter();
    }

    public logMessage(diagnosticLog: IDiagnosticLog) {
        throw new Error("STUB");
    }

    private _getMetadata(): [string, string, string, string, string] {
        throw new Error("STUB");
    }
}
