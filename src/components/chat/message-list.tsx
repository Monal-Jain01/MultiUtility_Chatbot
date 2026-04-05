"use client";

import { useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "./message-bubble";
import { EmptyState } from "./empty-state";
import type { ChatMessage } from "@/hooks/use-chat";

interface MessageListProps {
    messages: ChatMessage[];
}

export function MessageList({ messages }: MessageListProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    if (messages.length === 0) {
        return <EmptyState />;
    }

    return (
        <ScrollArea className="flex-1 h-full">
            <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
                <AnimatePresence initial={false}>
                    {messages.map((message) => (
                        <MessageBubble key={message.id} message={message} />
                    ))}
                </AnimatePresence>
                <div ref={bottomRef} />
            </div>
        </ScrollArea>
    );
}
