// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { Logger as OtelLogger, LogRecord } from "@opentelemetry/api-logs";
import { Attributes, diag } from "@opentelemetry/api";
import { IdGenerator, RandomIdGenerator } from "@opentelemetry/sdk-trace-base";

import * as Contracts from "../declarations/contracts";
import {
    AvailabilityData,
    KnownSeverityLevel,
    MessageData,
    MonitorDomain,
    PageViewData,
    TelemetryEventData,
    TelemetryExceptionData,
    TelemetryExceptionDetails
} from "../declarations/generated";
import { Util } from "../shared/util";
import { parseStack } from "../logs/exceptions";

/**
 * Log manual API to generate Application Insights telemetry
 */
export class LogApi {
    private _idGenerator: IdGenerator;
    private _logger: OtelLogger;

    /**
    * Constructs a new client of LogApi
    */
    constructor(logger: OtelLogger) {
        this._idGenerator = new RandomIdGenerator();
        this._logger = logger;
    }

    /**
       * Log information about availability of an application
       * @param telemetry      Object encapsulating tracking options
       */
    public trackAvailability(telemetry: Contracts.AvailabilityTelemetry): void {
        throw new Error("STUB");
    }

    /**
     * Log a page view
     * @param telemetry      Object encapsulating tracking options
     */
    public trackPageView(telemetry: Contracts.PageViewTelemetry): void {
        throw new Error("STUB");
    }

    /**
     * Log a trace message
     * @param telemetry      Object encapsulating tracking options
     */
    public trackTrace(telemetry: Contracts.TraceTelemetry): void {
        throw new Error("STUB");
    }

    /**
     * Log an exception
     * @param telemetry      Object encapsulating tracking options
     */
    public trackException(telemetry: Contracts.ExceptionTelemetry): void {
        throw new Error("STUB");
    }

    /**
     * Log a user action or other occurrence.
     * @param telemetry      Object encapsulating tracking options
     */
    public trackEvent(telemetry: Contracts.EventTelemetry): void {
        throw new Error("STUB");
    }

    private _telemetryToLogRecord(
        telemetry: Contracts.Telemetry,
        baseType: string,
        baseData: MonitorDomain
    ): LogRecord {
        throw new Error("STUB");
    }

    /**
    * Availability Log to LogRecord parsing.
    * @internal
    */
    private _availabilityToLogRecord(
        telemetry: Contracts.AvailabilityTelemetry
    ): LogRecord {
        throw new Error("STUB");
    }

    /**
     * Exception to LogRecord parsing.
     * @internal
     */
    private _exceptionToLogRecord(
        telemetry: Contracts.ExceptionTelemetry
    ): LogRecord {
        throw new Error("STUB");
    }

    /**
     * Trace to LogRecord parsing.
     * @internal
     */
    private _traceToLogRecord(telemetry: Contracts.TraceTelemetry): LogRecord {
        throw new Error("STUB");
    }

    /**
     * PageView to LogRecord parsing.
     * @internal
     */
    private _pageViewToLogRecord(
        telemetry: Contracts.PageViewTelemetry
    ): LogRecord {
        throw new Error("STUB");
    }

    /**
     * Event to LogRecord parsing.
     * @internal
     */
    private _eventToLogRecord(telemetry: Contracts.EventTelemetry): LogRecord {
        throw new Error("STUB");
    }
}
