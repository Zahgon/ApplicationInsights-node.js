// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { diag } from "@opentelemetry/api";
import { AzureMonitorLogExporter, AzureMonitorMetricExporter, AzureMonitorTraceExporter } from "@azure/monitor-opentelemetry-exporter";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { OTLPMetricExporter } from "@opentelemetry/exporter-metrics-otlp-http";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { LogRecordProcessor, BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { MetricReader, MeterProvider, PeriodicExportingMetricReader } from "@opentelemetry/sdk-metrics";
import { ParentBasedSampler, Sampler, SpanProcessor, TraceIdRatioBasedSampler, BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { NodeTracerProvider } from "@opentelemetry/sdk-trace-node";
import { Resource, defaultResource } from "@opentelemetry/resources";
import { AzureMonitorOpenTelemetryOptions } from "../types";

/**
 * Provides isolated OpenTelemetry providers for a TelemetryClient instance.
 */
export class TelemetryClientProvider {
    private _tracerProvider: NodeTracerProvider;
    private _meterProvider: MeterProvider;
    private _loggerProvider: LoggerProvider;
    private _metricReaders: MetricReader[] = [];
    private _spanProcessors: SpanProcessor[] = [];
    private _logProcessors: LogRecordProcessor[] = [];

    constructor(private _options: AzureMonitorOpenTelemetryOptions) {
        throw new Error("STUB");
    }

    public getTracer(name: string) {
        throw new Error("STUB");
    }

    public getMeter(name: string) {
        throw new Error("STUB");
    }

    public getLogger(name: string) {
        return this._loggerProvider.getLogger(name);
    }

    public async flush() {
        throw new Error("STUB");
    }

    public async shutdown() {
        throw new Error("STUB");
    }

    private _createSampler(): Sampler | undefined {
        throw new Error("STUB");
    }

    private _setupTracing(): SpanProcessor[] {
        throw new Error("STUB");
    }

    private _setupLogging(): LogRecordProcessor[] {
        throw new Error("STUB");
    }

    private _setupMetrics(): MetricReader[] {
        throw new Error("STUB");
    }

    private async _runWithErrorHandling<T>(promise: Promise<T>, message: string) {
        throw new Error("STUB");
    }
}
