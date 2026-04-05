"use client";

import { useState, useCallback } from "react";
import apiClient from "@/lib/api-client";

interface UploadedFile {
    id: string;
    file: File;
    filename: string;
    progress: number;
    status: "uploading" | "ready" | "error";
    serverId?: string;
}

const ALLOWED_TYPES = [
    "application/pdf",
    "image/png",
    "image/jpeg",
    "image/webp",
];

export function useFileUpload(threadId: string | null) {
    const [files, setFiles] = useState<UploadedFile[]>([]);

    const addFiles = useCallback(
        async (fileList: FileList | File[]) => {
            if (!threadId) return;

            const valid = Array.from(fileList).filter(
                (f) => ALLOWED_TYPES.includes(f.type) && f.size <= 50 * 1024 * 1024
            );

            for (const file of valid) {
                const id = crypto.randomUUID();
                setFiles((prev) => [
                    ...prev,
                    { id, file, filename: file.name, progress: 0, status: "uploading" },
                ]);

                try {
                    const formData = new FormData();
                    formData.append("file", file);
                    formData.append("thread_id", threadId);

                    const res = await apiClient.post("/api/v1/files/upload", formData, {
                        headers: { "Content-Type": "multipart/form-data" },
                        onUploadProgress: (e) => {
                            const pct = e.total ? Math.round((e.loaded / e.total) * 100) : 0;
                            setFiles((prev) =>
                                prev.map((f) => (f.id === id ? { ...f, progress: pct } : f))
                            );
                        },
                    });

                    setFiles((prev) =>
                        prev.map((f) =>
                            f.id === id
                                ? { ...f, status: "ready", progress: 100, serverId: res.data.id }
                                : f
                        )
                    );
                } catch {
                    setFiles((prev) =>
                        prev.map((f) =>
                            f.id === id ? { ...f, status: "error", progress: 0 } : f
                        )
                    );
                }
            }
        },
        [threadId]
    );

    const removeFile = useCallback((id: string) => {
        setFiles((prev) => prev.filter((f) => f.id !== id));
    }, []);

    const clearFiles = useCallback(() => setFiles([]), []);

    return { files, addFiles, removeFile, clearFiles };
}
