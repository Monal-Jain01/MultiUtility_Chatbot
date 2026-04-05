"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { streamChat } from "@/lib/stream-handler";
import apiClient from "@/lib/api-client";

export interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    content: string;
    isStreaming?: boolean;
    sources?: Array<{ filename: string; page_number: number }>;
}

export function useChat(threadId: string | null, onStreamDone?: () => void) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isStreaming, setIsStreaming] = useState(false);
    const abortRef = useRef(false);

    // Load messages when threadId changes
    useEffect(() => {
        if (!threadId) {
            setMessages([]);
            return;
        }

        let cancelled = false;

        async function loadMessages() {
            try {
                const res = await apiClient.get(
                    `/api/v1/threads/${threadId}/messages`,
                    { params: { limit: 200 } }
                );
                if (cancelled) return;

                const apiMessages = (res.data.messages || []).map(
                    (msg: { id: string; role: string; content: string; metadata?: Record<string, unknown> }) => ({
                        id: msg.id,
                        role: msg.role as "user" | "assistant",
                        content: msg.content,
                        isStreaming: false,
                        sources: (msg.metadata as { sources?: Array<{ filename: string; page_number: number }> })?.sources,
                    })
                );
                setMessages(apiMessages);
            } catch (err) {
                console.error("Failed to load messages:", err);
                if (!cancelled) setMessages([]);
            }
        }

        loadMessages();

        return () => {
            cancelled = true;
        };
    }, [threadId]);

    const sendMessage = useCallback(
        async (content: string, threadIdOverride?: string) => {
            if (!content.trim() || isStreaming) return;

            const effectiveThreadId = threadIdOverride ?? threadId;

            const userMsg: ChatMessage = {
                id: crypto.randomUUID(),
                role: "user",
                content: content.trim(),
            };

            const assistantMsg: ChatMessage = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: "",
                isStreaming: true,
            };

            setMessages((prev) => [...prev, userMsg, assistantMsg]);
            setIsStreaming(true);
            abortRef.current = false;

            const aId = assistantMsg.id;

            await streamChat(content, effectiveThreadId, {
                onToken: (token) => {
                    if (abortRef.current) return;
                    setMessages((prev) =>
                        prev.map((m) =>
                            m.id === aId ? { ...m, content: m.content + token } : m
                        )
                    );
                },
                onSources: (sources) => {
                    setMessages((prev) =>
                        prev.map((m) => (m.id === aId ? { ...m, sources } : m))
                    );
                },
                onError: (error) => {
                    setMessages((prev) =>
                        prev.map((m) =>
                            m.id === aId
                                ? { ...m, content: `Error: ${error}`, isStreaming: false }
                                : m
                        )
                    );
                    setIsStreaming(false);
                },
                onDone: (data) => {
                    setMessages((prev) =>
                        prev.map((m) =>
                            m.id === aId ? { ...m, id: data?.message_id || m.id, isStreaming: false } : m
                        )
                    );
                    setIsStreaming(false);
                    // Refresh thread list to pick up auto-generated title
                    onStreamDone?.();
                },
            });
        },
        [threadId, isStreaming, onStreamDone]
    );

    const clearMessages = useCallback(() => setMessages([]), []);

    return { messages, setMessages, isStreaming, sendMessage, clearMessages };
}
