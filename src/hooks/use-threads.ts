"use client";

import { useState, useEffect, useCallback } from "react";
import apiClient from "@/lib/api-client";

interface Thread {
    id: string;
    title: string;
    created_at: string;
    updated_at: string;
    is_archived: boolean;
    message_count: number;
}

export function useThreads() {
    const [threads, setThreads] = useState<Thread[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchThreads = useCallback(async () => {
        try {
            setIsLoading(true);
            const res = await apiClient.get("/api/v1/threads");
            setThreads(res.data.threads || []);
        } catch (err) {
            console.error("Failed to fetch threads:", err);
            setThreads([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const addThread = useCallback(async (title?: string) => {
        try {
            const res = await apiClient.post("/api/v1/threads", { title: title || "New Chat" });
            const newThread = res.data;
            setThreads((prev) => [newThread, ...prev]);
            return newThread as Thread;
        } catch (err) {
            console.error("Failed to create thread:", err);
            return null;
        }
    }, []);

    const removeThread = useCallback(async (threadId: string) => {
        try {
            await apiClient.delete(`/api/v1/threads/${threadId}`);
            setThreads((prev) => prev.filter((t) => t.id !== threadId));
        } catch (err) {
            console.error("Failed to delete thread:", err);
        }
    }, []);

    useEffect(() => {
        fetchThreads();
    }, [fetchThreads]);

    return { threads, isLoading, fetchThreads, addThread, removeThread };
}
