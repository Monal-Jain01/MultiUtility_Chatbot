"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
    language: string;
    value: string;
}

export function CodeBlock({ language, value }: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [value]);

    return (
        <div className="group relative my-3 overflow-hidden rounded-xl border border-border/50 bg-[#0D0D10] dark:bg-[#0D0D10]">
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-border/30 bg-[#161619] px-4 py-2">
                <span className="text-xs font-medium text-muted-foreground">
                    {language || "code"}
                </span>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground cursor-pointer"
                >
                    <AnimatePresence mode="wait">
                        {copied ? (
                            <motion.div
                                key="check"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.5, opacity: 0 }}
                                className="flex items-center gap-1 text-emerald-400"
                            >
                                <Check className="h-3.5 w-3.5" />
                                Copied
                            </motion.div>
                        ) : (
                            <motion.div
                                key="copy"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.5, opacity: 0 }}
                                className="flex items-center gap-1"
                            >
                                <Copy className="h-3.5 w-3.5" />
                                Copy
                            </motion.div>
                        )}
                    </AnimatePresence>
                </button>
            </div>

            {/* Code Content */}
            <div className="overflow-x-auto p-4">
                <pre className="text-sm leading-relaxed">
                    <code className="text-[#E4E4E7] font-mono">{value}</code>
                </pre>
            </div>
        </div>
    );
}
