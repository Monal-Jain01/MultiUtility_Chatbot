"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, FileUp, BookOpen } from "lucide-react";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80, damping: 18 } },
};

const features = [
    {
        icon: Zap,
        label: "Multi-Agent System",
        desc: "Specialized agents for complex research",
        iconBg: "bg-blue-500/10 dark:bg-blue-500/15",
        iconColor: "text-blue-500 dark:text-blue-400",
        glowColor: "group-hover:shadow-blue-500/20",
    },
    {
        icon: FileUp,
        label: "Document Analysis",
        desc: "Deep extraction from PDFs & images",
        iconBg: "bg-[#8B5CF6]/10 dark:bg-[#8B5CF6]/15",
        iconColor: "text-[#8B5CF6]",
        glowColor: "group-hover:shadow-[#8B5CF6]/20",
    },
    {
        icon: BookOpen,
        label: "RAG Augmented",
        desc: "Answers grounded in verifiable sources",
        iconBg: "bg-emerald-500/10 dark:bg-emerald-500/15",
        iconColor: "text-emerald-500 dark:text-emerald-400",
        glowColor: "group-hover:shadow-emerald-500/20",
    },
];

export function EmptyState() {
    return (
        <div className="flex h-full flex-1 flex-col items-center justify-center px-6 py-12">
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="w-full max-w-2xl text-center"
            >
                {/* Hero Icon with radial glow */}
                <motion.div variants={fadeUp} className="relative mx-auto mb-10">
                    {/* Outer glow pulse */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <motion.div
                            className="h-32 w-32 rounded-full bg-[#8B5CF6]/20 blur-[60px]"
                            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </div>

                    {/* Icon container */}
                    <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#8B5CF6] to-[#4F46E5] shadow-[0_0_50px_-10px_rgba(139,92,246,0.6)] ring-1 ring-white/25"
                    >
                        <Sparkles className="h-9 w-9 text-white" />
                    </motion.div>
                </motion.div>

                {/* Title */}
                <motion.h1
                    variants={fadeUp}
                    className="mb-3 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl"
                >
                    Welcome to VioletAI
                </motion.h1>

                <motion.p
                    variants={fadeUp}
                    className="mx-auto mb-14 max-w-md text-base leading-relaxed text-muted-foreground/80"
                >
                    Your advanced research assistant with multi-agent architecture
                    and RAG-powered document analysis.
                </motion.p>

                {/* Feature Cards */}
                <motion.div
                    variants={fadeUp}
                    className="grid gap-4 sm:grid-cols-3 sm:gap-5"
                >
                    {features.map((f) => (
                        <motion.div
                            key={f.label}
                            whileHover={{ y: -6, scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-6 text-left shadow-lg shadow-transparent backdrop-blur-xl transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.06] hover:shadow-xl ${f.glowColor}`}
                        >
                            {/* Hover glow blob */}
                            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#8B5CF6]/0 blur-2xl transition-all duration-500 group-hover:bg-[#8B5CF6]/10" />

                            <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${f.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                                <f.icon className={`h-5 w-5 ${f.iconColor}`} />
                            </div>
                            <h3 className="mb-1.5 text-sm font-semibold text-foreground">
                                {f.label}
                            </h3>
                            <p className="text-xs leading-relaxed text-muted-foreground/70">
                                {f.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}
