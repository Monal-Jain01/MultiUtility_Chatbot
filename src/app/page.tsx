"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/sidebar/sidebar";
import { MobileSidebar } from "@/components/sidebar/mobile-sidebar";
import { ChatWindow } from "@/components/chat/chat-window";
import { useChat } from "@/hooks/use-chat";
import { useThreads } from "@/hooks/use-threads";
import { useFileUpload } from "@/hooks/use-file-upload";

export default function HomePage() {
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const { threads, isLoading, addThread, removeThread, fetchThreads } =
    useThreads();
  const { messages, isStreaming, sendMessage, clearMessages } = useChat(
    activeThreadId,
    fetchThreads // refresh thread list after streaming (picks up auto-generated titles)
  );
  const { files, addFiles, removeFile, clearFiles } =
    useFileUpload(activeThreadId);

  const handleNewChat = useCallback(() => {
    setActiveThreadId(null);
    clearMessages();
    clearFiles();
  }, [clearMessages, clearFiles]);

  const handleSelectThread = useCallback(
    (threadId: string) => {
      setActiveThreadId(threadId);
      // Messages are now loaded automatically by use-chat when threadId changes
      clearFiles();
    },
    [clearFiles]
  );

  const handleDeleteThread = useCallback(
    async (threadId: string) => {
      await removeThread(threadId);
      if (activeThreadId === threadId) {
        setActiveThreadId(null);
        clearMessages();
      }
    },
    [removeThread, activeThreadId, clearMessages]
  );

  const handleSend = useCallback(
    async (message: string) => {
      let targetThreadId = activeThreadId;

      // Create a thread first if there's none active
      if (!targetThreadId) {
        const newThread = await addThread();
        if (newThread) {
          targetThreadId = newThread.id;
          setActiveThreadId(newThread.id);
        } else {
          return; // Failed to create thread
        }
      }

      // Pass the thread ID directly to avoid React state timing issues
      sendMessage(message, targetThreadId);
    },
    [activeThreadId, addThread, sendMessage]
  );

  const handleFilesSelected = useCallback(
    (fileList: FileList) => {
      addFiles(fileList);
    },
    [addFiles]
  );

  return (
    <div className="relative flex h-screen overflow-hidden">
      {/* Desktop Sidebar — glass panel */}
      <aside className="z-30 hidden w-70 shrink-0 lg:block">
        <Sidebar
          threads={threads}
          activeThreadId={activeThreadId}
          isLoading={isLoading}
          onNewChat={handleNewChat}
          onSelectThread={handleSelectThread}
          onDeleteThread={handleDeleteThread}
        />
      </aside>

      {/* Main Chat Area */}
      <main className="relative z-10 flex flex-1 flex-col overflow-hidden">
        {/* Mobile Header — glassmorphism bar */}
        <header className="flex items-center gap-3 border-b border-white/6 bg-background/60 px-4 py-3 backdrop-blur-2xl lg:hidden">
          <MobileSidebar
            threads={threads}
            activeThreadId={activeThreadId}
            isLoading={isLoading}
            onNewChat={handleNewChat}
            onSelectThread={handleSelectThread}
            onDeleteThread={handleDeleteThread}
          />
          <span className="bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] bg-clip-text text-sm font-bold tracking-tight text-transparent">
            VioletAI
          </span>
        </header>

        {/* Chat Window */}
        <ChatWindow
          messages={messages}
          isStreaming={isStreaming}
          onSend={handleSend}
          files={files}
          onFilesSelected={handleFilesSelected}
          onRemoveFile={removeFile}
          threadId={activeThreadId}
        />
      </main>
    </div>
  );
}
