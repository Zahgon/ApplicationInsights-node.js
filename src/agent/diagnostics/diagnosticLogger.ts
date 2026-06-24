// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { IAgentLogger, IDiagnosticLog } from "../types";
import { BaseDiagnosticLogger } from "./baseDiagnosticLogger";


export class DiagnosticLogger extends BaseDiagnosticLogger {
    constructor(instrumentationKey: string, agentLogger: IAgentLogger = console) {
        super(instrumentationKey, agentLogger);
    }

    public logMessage(diagnosticLog: IDiagnosticLog) {
        throw new Error("STUB");
    }

    private _addCommonProperties(diagnosticLog: IDiagnosticLog) {
        throw new Error("STUB");
    }
}
