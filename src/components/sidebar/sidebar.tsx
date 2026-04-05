"use client";

import { motion } from "framer-motion";
import { Plus, MessageSquare, Trash2, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Thread } from "@/types";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SidebarProps {
    threads: Thread[];
    activeThreadId: string | null;
    isLoading: boolean;
    onNewChat: () => void;
    onSelectThread: (threadId: string) => void;
    onDeleteThread: (threadId: string) => void;
}

export function Sidebar({
    threads,
    activeThreadId,
    isLoading,
    onNewChat,
    onSelectThread,
    onDeleteThread,
}: SidebarProps) {
    return (
        <div className="relative flex h-full flex-col border-r border-white/[0.06] bg-background/40 backdrop-blur-3xl transition-colors duration-500">
            {/* Sidebar inner glow along right edge */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#8B5CF6]/20 to-transparent" />

            {/* Header */}
            <div className="flex items-center gap-3 px-5 pb-4 pt-6">
                <div className="flex flex-1 items-center gap-3">
                    <motion.div
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#4F46E5] shadow-[0_0_25px_-5px_rgba(139,92,246,0.5)] ring-1 ring-white/20"
                    >
                        <Sparkles className="h-4 w-4 text-white" />
                        {/* Pulse ring */}
                        <span className="absolute inset-0 animate-ping rounded-xl bg-[#8B5CF6]/20 [animation-duration:3s]" />
                    </motion.div>
                    <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-base font-bold tracking-tight text-transparent">
                        VioletAI
                    </span>
                </div>
                <ThemeToggle />
            </div>

            {/* New Chat CTA */}
            <div className="px-4 pb-5">
                <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 6px 25px -5px rgba(139,92,246,0.45)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onNewChat}
                    className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_15px_-3px_rgba(139,92,246,0.4)] transition-shadow cursor-pointer"
                >
                    {/* Shine sweep */}
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent [animation:shimmer_3s_ease-in-out_infinite]" />
                    <Plus className="h-4 w-4" />
                    New Chat
                </motion.button>
            </div>

            {/* Thread List */}
            <ScrollArea className="flex-1 px-3">
                <div className="space-y-0.5 py-1">
                    {isLoading ? (
                        <div className="space-y-2 px-2">
                            {[...Array(5)].map((_, i) => (
                                <div
                                    key={i}
                                    className="h-10 rounded-xl bg-muted/30 animate-pulse"
                                    style={{ animationDelay: `${i * 100}ms` }}
                                />
                            ))}
                        </div>
                    ) : threads.length === 0 ? (
                        <p className="px-3 py-10 text-center text-xs text-muted-foreground/60">
                            Start a conversation
                        </p>
                    ) : (
                        threads.map((thread, index) => (
                            <motion.div
                                key={thread.id}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    delay: index * 0.035,
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 24,
                                }}
                            >
                                <ThreadItem
                                    thread={thread}
                                    isActive={thread.id === activeThreadId}
                                    onSelect={() => onSelectThread(thread.id)}
                                    onDelete={() => onDeleteThread(thread.id)}
                                />
                            </motion.div>
                        ))
                    )}
                </div>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t border-white/[0.04] p-4">
                <div className="flex items-center gap-2 rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-xs text-muted-foreground/70 backdrop-blur-sm">
                    <div className="relative h-2 w-2">
                        <span className="absolute inset-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/50 [animation-duration:2s]" />
                    </div>
                    <span className="font-medium">Gemini Flash 2.5</span>
                </div>
            </div>
        </div>
    );
}

// ─── Thread Item ───

interface ThreadItemProps {
    thread: Thread;
    isActive: boolean;
    onSelect: () => void;
    onDelete: () => void;
}

function ThreadItem({ thread, isActive, onSelect, onDelete }: ThreadItemProps) {
    return (
        <motion.button
            whileHover={{ x: 2 }}
            onClick={onSelect}
            className={cn(
                "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all duration-200 cursor-pointer overflow-hidden",
                isActive
                    ? "bg-white/[0.08] text-foreground font-medium"
                    : "text-foreground/60 hover:bg-white/[0.04] hover:text-foreground/90"
            )}
        >
            {/* Active indicator bar */}
            {isActive && (
                <motion.div
                    layoutId="activeThread"
                    className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-gradient-to-b from-[#8B5CF6] to-[#6366F1] shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
            )}

            <MessageSquare className={cn(
                "h-4 w-4 shrink-0 transition-colors",
                isActive ? "text-[#8B5CF6]" : "text-muted-foreground/50 group-hover:text-muted-foreground"
            )} />

            <span className="flex-1 truncate">{thread.title || "New Chat"}</span>

            <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(239,68,68,0.1)" }}
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                }}
                className="rounded-lg p-1.5 text-muted-foreground/40 opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive cursor-pointer z-10"
            >
                <Trash2 className="h-3.5 w-3.5" />
            </motion.button>
        </motion.button>
    );
}
