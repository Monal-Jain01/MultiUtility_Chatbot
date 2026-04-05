"use client";

import { useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Image as ImageIcon, X, Loader2, AlertCircle } from "lucide-react";

interface UploadedFileItem {
    id: string;
    file: File;
    filename: string;
    progress: number;
    status: "uploading" | "ready" | "error";
}

interface FileUploadProps {
    files: UploadedFileItem[];
    onFilesSelected: (files: FileList) => void;
    onRemoveFile: (id: string) => void;
    threadId: string | null;
}

export function FileUpload({
    files,
    onFilesSelected,
    onRemoveFile,
    threadId,
}: FileUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            if (e.dataTransfer.files.length && threadId) {
                onFilesSelected(e.dataTransfer.files);
            }
        },
        [onFilesSelected, threadId]
    );

    if (files.length === 0) return null;

    return (
        <div className="px-4 pb-2 max-w-3xl mx-auto w-full">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide py-1 px-1">
                <AnimatePresence mode="popLayout">
                    {files.map((file) => (
                        <motion.div
                            layout
                            key={file.id}
                            initial={{ opacity: 0, scale: 0.8, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: -10 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            className="group relative flex shrink-0 items-center gap-3 rounded-2xl border border-border/40 bg-card/60 px-3.5 py-2.5 shadow-sm backdrop-blur-xl transition-colors hover:border-[rgba(139,92,246,0.5)] hover:shadow-[0_4px_12px_rgba(139,92,246,0.1)]"
                        >
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-xl ${file.file.type.startsWith("image/")
                                        ? "bg-pink-500/10 text-pink-500"
                                        : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                                    }`}
                            >
                                {file.file.type.startsWith("image/") ? (
                                    <ImageIcon className="h-4 w-4" />
                                ) : (
                                    <FileText className="h-4 w-4" />
                                )}
                            </div>

                            <div className="max-w-[140px]">
                                <p className="truncate text-xs font-semibold text-foreground/90">
                                    {file.filename}
                                </p>
                                <p className="text-[11px] font-medium text-muted-foreground/70">
                                    {file.status === "uploading"
                                        ? `${file.progress}%`
                                        : file.status === "error"
                                            ? "Failed"
                                            : "Ready"}
                                </p>
                            </div>

                            {file.status === "uploading" && (
                                <Loader2 className="h-4 w-4 animate-spin text-[#8B5CF6]" />
                            )}
                            {file.status === "error" && (
                                <AlertCircle className="h-4 w-4 text-destructive" />
                            )}

                            {file.status === "uploading" && (
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden rounded-b-2xl">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1]"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${file.progress}%` }}
                                        transition={{ ease: "linear" }}
                                    />
                                </div>
                            )}

                            <button
                                onClick={() => onRemoveFile(file.id)}
                                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-border/50 bg-card text-muted-foreground opacity-0 shadow-sm transition-all hover:text-destructive group-hover:opacity-100 cursor-pointer hover:border-destructive/30 hover:bg-destructive/10"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <input ref={inputRef} type="file" className="hidden" />
        </div>
    );
}

/* ─── Drop Zone (for empty chat) ─── */
export function DropZone({
    onDrop,
}: {
    onDrop: (files: FileList) => void;
}) {
    return (
        <motion.div
            whileHover={{ scale: 1.01, borderColor: "rgba(139,92,246,0.5)" }}
            whileTap={{ scale: 0.99 }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files.length) onDrop(e.dataTransfer.files);
            }}
            className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-border/50 bg-card/20 p-10 transition-all hover:bg-[rgba(139,92,246,0.02)]"
        >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B5CF6]/10">
                <Upload className="h-6 w-6 text-[#8B5CF6]" />
            </div>
            <div className="text-center">
                <p className="text-sm font-medium text-foreground">
                    Drag & drop files here
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                    Supports PDFs and images up to 50MB
                </p>
            </div>
        </motion.div>
    );
}
