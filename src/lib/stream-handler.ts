// ─── SSE Streaming Handler ───
// Uses native fetch (not axios) because axios does not support
// ReadableStream for server-sent events.

import { API_BASE_URL, getUserId } from "./api-client";

export interface StreamCallbacks {
    onToken: (token: string) => void;
    onSources: (sources: Array<{ filename: string; page_number: number }>) => void;
    onError: (error: string) => void;
    onDone: (data?: { message_id?: string; thread_id?: string }) => void;
    onMetadata?: (metadata: Record<string, unknown>) => void;
}

export async function streamChat(
    message: string,
    threadId: string | null,
    callbacks: StreamCallbacks
): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/v1/chat/stream`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-User-Id": getUserId(),
        },
        body: JSON.stringify({
            message,
            thread_id: threadId,
        }),
    });

    if (!response.ok) {
        const errBody = await response.json().catch(() => ({ detail: "Stream failed" }));
        callbacks.onError(errBody.detail || `HTTP ${response.status}`);
        return;
    }

    const reader = response.body?.getReader();
    if (!reader) {
        callbacks.onError("No response stream available");
        return;
    }

    const decoder = new TextDecoder();
    let buffer = "";
    let doneReceived = false;

    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
                if (line.startsWith("data: ")) {
                    const data = line.slice(6).trim();
                    if (!data) continue;

                    try {
                        const parsed = JSON.parse(data);
                        switch (parsed.type) {
                            case "token":
                                callbacks.onToken(parsed.content || "");
                                break;
                            case "sources":
                                callbacks.onSources(parsed.sources || []);
                                break;
                            case "metadata":
                                callbacks.onMetadata?.(parsed);
                                break;
                            case "done":
                                doneReceived = true;
                                callbacks.onDone({
                                    message_id: parsed.message_id,
                                    thread_id: parsed.thread_id,
                                });
                                return;
                            case "error":
                                callbacks.onError(parsed.detail || parsed.content || "Unknown error");
                                return;
                        }
                    } catch {
                        // Not valid JSON — treat as raw token text
                        if (data) callbacks.onToken(data);
                    }
                }
            }
        }
    } finally {
        reader.releaseLock();
        if (!doneReceived) {
            callbacks.onDone();
        }
    }
}
