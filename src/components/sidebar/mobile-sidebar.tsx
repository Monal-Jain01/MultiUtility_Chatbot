"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Sparkles } from "lucide-react";
import { Sidebar } from "./sidebar";
import type { Thread } from "@/types";

interface MobileSidebarProps {
    threads: Thread[];
    activeThreadId: string | null;
    isLoading: boolean;
    onNewChat: () => void;
    onSelectThread: (threadId: string) => void;
    onDeleteThread: (threadId: string) => void;
}

export function MobileSidebar({
    threads,
    activeThreadId,
    isLoading,
    onNewChat,
    onSelectThread,
    onDeleteThread,
}: MobileSidebarProps) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button
                variant="ghost"
                size="icon"
                className="shrink-0 -ml-2 text-muted-foreground hover:text-foreground"
                onClick={() => setOpen(true)}
            >
                <Menu className="h-5 w-5" />
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent
                    side="left"
                    className="w-[300px] border-r-border/40 bg-sidebar/80 p-0 backdrop-blur-3xl sm:w-[320px]"
                >
                    {/* Hidden title for accessibility */}
                    <SheetTitle className="sr-only">Menu</SheetTitle>

                    <Sidebar
                        threads={threads}
                        activeThreadId={activeThreadId}
                        isLoading={isLoading}
                        onNewChat={() => {
                            onNewChat();
                            setOpen(false);
                        }}
                        onSelectThread={(id) => {
                            onSelectThread(id);
                            setOpen(false);
                        }}
                        onDeleteThread={(id) => {
                            onDeleteThread(id);
                            // Don't close sidebar on delete
                        }}
                    />
                </SheetContent>
            </Sheet>
        </>
    );
}
