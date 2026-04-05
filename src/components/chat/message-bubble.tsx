"use client";

import { motion } from "framer-motion";
import { User, Sparkles, FileText } from "lucide-react";
import { MarkdownRenderer } from "./markdown-renderer";
import type { ChatMessage } from "@/hooks/use-chat";

interface MessageBubbleProps {
    message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.role === "user";

    return (
        <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className={`flex gap-4 ${isUser ? "flex-row-reverse" : "flex-row"}`}
        >
            {/* Avatar */}
            <div className="shrink-0 pt-1">
                <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className={`relative flex h-9 w-9 items-center justify-center rounded-xl ${isUser
                        ? "bg-white/[0.06] ring-1 ring-white/[0.08] text-foreground/80"
                        : "bg-gradient-to-br from-[#8B5CF6] to-[#4F46E5] text-white shadow-[0_0_25px_-5px_rgba(139,92,246,0.45)] ring-1 ring-white/20"
                        }`}
                >
                    {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                </motion.div>
            </div>

            {/* Content */}
            <div className={`flex max-w-[80%] flex-col gap-1.5 ${isUser ? "items-end" : "items-start"}`}>
                <span className="px-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                    {isUser ? "You" : "Violet"}
                </span>

                <div
                    className={`relative overflow-hidden rounded-2xl px-5 py-4 backdrop-blur-xl transition-all ${isUser
                        ? "bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white rounded-tr-md shadow-[0_8px_25px_-8px_rgba(139,92,246,0.35)] ring-1 ring-white/10"
                        : "bg-white/[0.04] border border-white/[0.06] rounded-tl-md shadow-lg shadow-black/5 hover:bg-white/[0.06] hover:border-white/[0.1]"
                        }`}
                >
                    {/* Subtle inner highlight for AI */}
                    {!isUser && (
                        <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#8B5CF6]/[0.04] blur-2xl" />
                    )}

                    {isUser ? (
                        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    ) : message.content ? (
                        <div className="text-[15px] leading-relaxed">
                            <MarkdownRenderer content={message.content} />
                        </div>
                    ) : message.isStreaming ? (
                        <StreamingIndicator />
                    ) : null}
                </div>

                {/* Sources */}
                {message.sources && message.sources.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="flex flex-wrap gap-2 mt-2"
                    >
                        {message.sources.map((source, i) => (
                            <motion.span
                                key={i}
                                whileHover={{ scale: 1.06 }}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#8B5CF6]/15 bg-[#8B5CF6]/[0.05] px-3 py-1 text-[11px] font-medium text-[#8B5CF6] backdrop-blur-sm transition-colors hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/10"
                            >
                                <FileText className="h-3 w-3" />
                                {source.filename}
                                {source.page_number > 0 && ` p.${source.page_number}`}
                            </motion.span>
                        ))}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}

function StreamingIndicator() {
    return (
        <div className="flex items-center gap-2 py-1">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="h-2 w-2 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6366F1]"
                    animate={{
                        y: [0, -6, 0],
                        opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}
