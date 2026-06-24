// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT license. See LICENSE file in the project root for details.

import { Logger, LogRecord, SeverityNumber, logs } from "@opentelemetry/api-logs";
import { InstrumentationConfig } from "@opentelemetry/instrumentation";
import { channel, IStandardEvent, trueFilter } from "diagnostic-channel";
import { console as consolePub } from "diagnostic-channel-publishers";


let logger: Logger;
let logSendingLevel: SeverityNumber;

const subscriber = (event: IStandardEvent<consolePub.IConsoleData>) => {
    throw new Error("STUB");
};

export function enable(config?: InstrumentationConfig & { logSendingLevel?: SeverityNumber }) {
    if (config?.enabled) {
        logger = logs.getLogger("ApplicationInsightsConsoleLogger");
        logSendingLevel = config.logSendingLevel || SeverityNumber.UNSPECIFIED;
        channel.subscribe<consolePub.IConsoleData>("console", subscriber, trueFilter);
    }
}

export function dispose() {
    throw new Error("STUB");
}
