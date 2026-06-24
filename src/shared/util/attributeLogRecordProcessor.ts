import { LogRecordProcessor, ReadableLogRecord } from "@opentelemetry/sdk-logs";

export class AttributeLogProcessor implements LogRecordProcessor {
    private _attributes: { [key: string]: string };
    constructor(attributes: { [key: string]: string }) {
        this._attributes = attributes;
    }
    
    // Override onEmit to apply log record attributes before exporting
    onEmit(record: ReadableLogRecord) {
        throw new Error("STUB");
    }

    shutdown(): Promise<void> {
        throw new Error("STUB");
    }

    forceFlush(): Promise<void> {
        throw new Error("STUB");
    }
}
