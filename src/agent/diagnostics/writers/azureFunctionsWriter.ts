// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { APPLICATION_INSIGHTS_OPENTELEMETRY_VERSION } from "../../../types";
import { AZURE_APP_NAME, IAgentLogger } from "../../types";

const AZURE_FUNCTIONS_DIAGNOSTIC_PREFIX = "LanguageWorkerConsoleLogMS_APPLICATION_INSIGHTS_LOGS";

export class AzureFunctionsWriter implements IAgentLogger {
    private _appName: string;
    private _instrumentationKey: string;
    private _agentVersion: string;

    constructor(instrumentationKey: string) {
        this._instrumentationKey = instrumentationKey;
        this._appName = AZURE_APP_NAME;
        this._agentVersion = APPLICATION_INSIGHTS_OPENTELEMETRY_VERSION;
    }

    public log(log: any) {
        throw new Error("STUB");
    }

    public error(log: any) {
        throw new Error("STUB");
    }

    private _getAzureFnLog(log: any): string {
        throw new Error("STUB");
    }
}
