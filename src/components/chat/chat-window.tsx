"use client";

import { MessageList } from "./message-list";
import { ChatInput } from "./chat-input";
import { FileUpload } from "./file-upload";
import type { ChatMessage } from "@/hooks/use-chat";

interface UploadedFileItem {
    id: string;
    file: File;
    filename: string;
    progress: number;
    status: "uploading" | "ready" | "error";
}

interface ChatWindowProps {
    messages: ChatMessage[];
    isStreaming: boolean;
    onSend: (message: string) => void;
    files: UploadedFileItem[];
    onFilesSelected: (files: FileList) => void;
    onRemoveFile: (id: string) => void;
    threadId: string | null;
}

export function ChatWindow({
    messages,
    isStreaming,
    onSend,
    files,
    onFilesSelected,
    onRemoveFile,
    threadId,
}: ChatWindowProps) {
    return (
        <div className="flex h-full flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-hidden">
                <MessageList messages={messages} />
            </div>

            {/* File Previews */}
            <FileUpload
                files={files}
                onFilesSelected={onFilesSelected}
                onRemoveFile={onRemoveFile}
                threadId={threadId}
            />

            {/* Input */}
            <ChatInput
                onSend={onSend}
                isStreaming={isStreaming}
                onFilesSelected={onFilesSelected}
            />
        </div>
    );
}
