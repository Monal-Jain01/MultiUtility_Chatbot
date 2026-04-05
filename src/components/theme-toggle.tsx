"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Monitor } from "lucide-react";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return <div className="h-8 w-8" />;

    const cycleTheme = () => {
        if (theme === "dark") setTheme("light");
        else if (theme === "light") setTheme("system");
        else setTheme("dark");
    };

    const getIcon = () => {
        switch (theme) {
            case "dark":
                return <Moon className="h-4 w-4 text-zinc-400" key="moon" />;
            case "light":
                return <Sun className="h-4 w-4 text-zinc-500" key="sun" />;
            default:
                return <Monitor className="h-4 w-4 text-zinc-400" key="system" />;
        }
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={cycleTheme}
            className="relative flex h-8 w-8 items-center justify-center rounded-full border border-transparent bg-transparent transition-colors hover:border-border/50 hover:bg-muted/50 focus:outline-none cursor-pointer"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={theme}
                    initial={{ y: -20, opacity: 0, rotate: -45 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 20, opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute"
                >
                    {getIcon()}
                </motion.div>
            </AnimatePresence>
        </motion.button>
    );
}
