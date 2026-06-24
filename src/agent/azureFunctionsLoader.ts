// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { resourceFromAttributes } from "@opentelemetry/resources";
import { AgentLoader } from "./agentLoader";
import { DiagnosticLogger } from "./diagnostics/diagnosticLogger";
import { StatusLogger } from "./diagnostics/statusLogger";
import { AzureFunctionsWriter } from "./diagnostics/writers/azureFunctionsWriter";
import { Attributes } from "@opentelemetry/api";
import {
    SEMRESATTRS_SERVICE_NAME,
    SEMRESATTRS_SERVICE_INSTANCE_ID,
} from "@opentelemetry/semantic-conventions";

export class AzureFunctionsLoader extends AgentLoader {
    
    constructor() {
        throw new Error("STUB");
    }
}
