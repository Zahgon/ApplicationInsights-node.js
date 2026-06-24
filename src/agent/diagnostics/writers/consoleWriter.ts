// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { Util } from "../../../shared/util";
import { IAgentLogger } from "../../types";

export class ConsoleWriter implements IAgentLogger {
    log(message?: any, ...optional: any[]) {
        throw new Error("STUB");
    }

    error(message?: any, ...optional: any[]) {
        throw new Error("STUB");
    }
}
