"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Paperclip, Square, ArrowUp } from "lucide-react";

interface ChatInputProps {
    onSend: (message: string) => void;
    isStreaming: boolean;
    onFilesSelected: (files: FileList) => void;
}

export function ChatInput({
    onSend,
    isStreaming,
    onFilesSelected,
}: ChatInputProps) {
    const [input, setInput] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragOver, setIsDragOver] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = useCallback(() => {
        if (!input.trim() || isStreaming) return;
        onSend(input);
        setInput("");
        if (textareaRef.current) textareaRef.current.style.height = "auto";
    }, [input, isStreaming, onSend]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInput(e.target.value);
        const el = e.target;
        el.style.height = "auto";
        el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
    };

    const canSend = input.trim().length > 0;

    return (
        <div className="relative border-t border-white/[0.04] bg-background/30 backdrop-blur-3xl">
            {/* Top edge glow */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/20 to-transparent" />

            <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-4">
                <motion.div
                    animate={{
                        boxShadow: isFocused
                            ? "0 0 0 1px rgba(139,92,246,0.3), 0 0 30px -10px rgba(139,92,246,0.2), 0 20px 40px -15px rgba(0,0,0,0.3)"
                            : isDragOver
                                ? "0 0 0 2px rgba(139,92,246,0.5), 0 0 40px -10px rgba(139,92,246,0.3)"
                                : "0 0 0 1px rgba(255,255,255,0.06), 0 8px 25px -12px rgba(0,0,0,0.25)",
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="relative flex items-end gap-2 rounded-[28px] bg-white/[0.04] p-2 backdrop-blur-2xl"
                    onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragOver(false);
                        if (e.dataTransfer.files.length) onFilesSelected(e.dataTransfer.files);
                    }}
                >
                    {/* Attach button */}
                    <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground/60 transition-colors hover:bg-white/[0.06] hover:text-[#8B5CF6] cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <Paperclip className="h-[18px] w-[18px]" />
                    </motion.button>

                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => {
                            if (e.target.files) onFilesSelected(e.target.files);
                            e.target.value = "";
                        }}
                    />

                    {/* Textarea */}
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={handleInput}
                        onKeyDown={handleKeyDown}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="Ask VioletAI anything..."
                        rows={1}
                        className="my-2 max-h-[220px] flex-1 resize-none bg-transparent px-2 text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                    />

                    {/* Send / Stop button */}
                    <AnimatePresence mode="popLayout">
                        <motion.button
                            key={isStreaming ? "stop" : "send"}
                            initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            exit={{ scale: 0.5, opacity: 0, rotate: 90 }}
                            transition={{ type: "spring", stiffness: 350, damping: 22 }}
                            whileHover={canSend || isStreaming ? { scale: 1.08 } : {}}
                            whileTap={canSend || isStreaming ? { scale: 0.9 } : {}}
                            onClick={isStreaming ? undefined : handleSubmit}
                            disabled={!canSend && !isStreaming}
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all cursor-pointer ${isStreaming
                                ? "bg-destructive text-white shadow-lg shadow-destructive/25"
                                : canSend
                                    ? "bg-gradient-to-br from-[#8B5CF6] to-[#4F46E5] text-white shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)] ring-1 ring-white/10"
                                    : "bg-white/[0.06] text-muted-foreground/30 cursor-not-allowed"
                                }`}
                        >
                            {isStreaming ? (
                                <Square className="h-4 w-4 fill-current" />
                            ) : (
                                <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
                            )}
                        </motion.button>
                    </AnimatePresence>
                </motion.div>

                <p className="mt-3.5 text-center text-[11px] text-muted-foreground/40">
                    VioletAI may produce inaccurate information. Verify important details.
                </p>
            </div>
        </div>
    );
}
