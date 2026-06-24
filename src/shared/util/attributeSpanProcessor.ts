import { SpanProcessor, Span } from "@opentelemetry/sdk-trace-base";

export class AttributeSpanProcessor implements SpanProcessor {
    private _attributes: { [key: string]: string };
    constructor(attributes: { [key: string]: string }) {
        this._attributes = attributes;
    }
    
    // Implement onStart to apply span attributes before exporting
    onStart(span: Span): void {
        throw new Error("STUB");
    }

    onEnd(): void {
        throw new Error("STUB");
    }

    shutdown(): Promise<void> {
        throw new Error("STUB");
    }

    forceFlush(): Promise<void> {
        throw new Error("STUB");
    }
}
