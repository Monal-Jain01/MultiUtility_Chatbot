// ─── VioletAI Axios API Client ───

import axios from "axios";

const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function getUserId(): string {
    if (typeof window === "undefined") return "dev-user";
    let userId = localStorage.getItem("violetai_user_id");
    if (!userId) {
        userId = crypto.randomUUID();
        localStorage.setItem("violetai_user_id", userId);
    }
    return userId;
}

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach user ID to every request
apiClient.interceptors.request.use((config) => {
    config.headers["X-User-Id"] = getUserId();
    return config;
});

// Global error handling
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.detail || error.message || "An unexpected error occurred";
        console.error(`[API Error] ${error.config?.method?.toUpperCase()} ${error.config?.url}:`, message);
        
        // We can extend this to show global toasts later
        return Promise.reject(error);
    }
);

export { apiClient, API_BASE_URL, getUserId };
export default apiClient;
