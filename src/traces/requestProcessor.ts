// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { Context, SpanKind, TraceFlags } from "@opentelemetry/api";
import { ReadableSpan, Span, SpanProcessor } from "@opentelemetry/sdk-trace-base";

/**
 * Azure Monitor Incoming & Outgoing Request Processor.
 * @internal
 */
export class RequestSpanProcessor implements SpanProcessor {
    private _enableDependencyTelemetry: boolean;
    private _enableRequestTelemetry: boolean;

    constructor(enableDependencyTelemetry: boolean, enableRequestTelemetry: boolean) {
        this._enableDependencyTelemetry = enableDependencyTelemetry;
        this._enableRequestTelemetry = enableRequestTelemetry;
    }

    forceFlush(): Promise<void> {
        throw new Error("STUB");
    }

    onStart(span: Span, _context: Context): void {
        throw new Error("STUB");
    }

    onEnd(span: ReadableSpan): void {
        throw new Error("STUB");
    }

    shutdown(): Promise<void> {
        throw new Error("STUB");
    }
}