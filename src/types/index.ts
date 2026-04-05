// ─── VioletAI TypeScript Types ───

export interface Thread {
    id: string;
    title: string;
    created_at: string;
    updated_at: string;
    is_archived: boolean;
    message_count: number;
}

export interface Message {
    id: string;
    thread_id: string;
    role: "user" | "assistant" | "system";
    content: string;
    metadata: MessageMetadata | null;
    created_at: string;
}

export interface MessageMetadata {
    model?: string;
    token_count?: number;
    sources?: MessageSource[];
}

export interface MessageSource {
    filename: string;
    page_number: number;
}

export interface ChatRequest {
    message: string;
    thread_id?: string;
}

export interface StreamEvent {
    event: "token" | "sources" | "metadata" | "error" | "done";
    data: string;
}

export interface FileUploadResponse {
    id: string;
    filename: string;
    file_type: string;
    file_size_bytes: number;
    processing_status: "pending" | "processing" | "completed" | "failed";
    created_at: string;
}

export interface FileStatusResponse {
    id: string;
    filename: string;
    processing_status: "pending" | "processing" | "completed" | "failed";
    error_message: string | null;
}

export interface ThreadCreateRequest {
    title?: string;
}

export interface ThreadListResponse {
    threads: Thread[];
    total: number;
}

export interface MessageListResponse {
    messages: Message[];
    total: number;
}

// Chat UI state
export interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    content: string;
    isStreaming?: boolean;
    sources?: MessageSource[];
    timestamp: Date;
}

export interface UploadedFile {
    id: string;
    file: File;
    filename: string;
    progress: number;
    status: "uploading" | "ready" | "error";
    serverId?: string;
}
