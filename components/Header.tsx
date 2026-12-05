"use client";

import { useEffect, useRef, useState } from "react";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import gsap from "gsap";
import { MenuIcon, X } from "lucide-react";
import { useProgress } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { useSystemStore } from "@/app/store/useSystemStore";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
    { label: "Home", section: 0 },
    { label: "Journey", section: 1 },
    { label: "Projects", section: 2 },
    { label: "Playground", section: 3 },
    { label: "Contact", section: 4 },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function ThemeToggle({ className = "" }: { className?: string }) {
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <button
            type="button"
            aria-label="Toggle colour theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className={`relative flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors duration-300 hover:bg-primary/10 ${className}`}>
            <SunIcon className="absolute h-4 w-4 rotate-0 scale-100 transition-transform duration-500 ease-out dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform duration-500 ease-out dark:rotate-0 dark:scale-100" />
        </button>
    );
}

export default function Header() {
    const pathname = usePathname();
    const router = useRouter();
    const { section, setSection } = useSystemStore((state) => state);
    const isHome = pathname === "/";

    const [open, setOpen] = useState(false);

    // ----- Loading screen (3D assets) -----
    const { progress } = useProgress();
    const progressRef = useRef({ value: 0 });
    const [displayProgress, setDisplayProgress] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const tween = gsap.to(progressRef.current, {
            value: progress,
            duration: 0.4,
            ease: "power2.out",
            onUpdate: () =>
                setDisplayProgress(Math.round(progressRef.current.value)),
            onComplete: () => {
                if (progress >= 100) setLoading(false);
            },
        });
        return () => {
            tween.kill();
        };
    }, [progress]);

    // Close the mobile menu with Escape
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const goTo = (target: number) => {
        setSection(target);
        setOpen(false);
        if (!isHome) router.push("/");
    };

    return (
        <div className="pointer-events-none fixed inset-0 z-20">
            {/* ---------- Loader ---------- */}
            <AnimatePresence>
                {loading && isHome && (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: EASE_OUT }}
                        className="pointer-events-auto absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-background">
                        <p className="eyebrow">Loading experience</p>
                        <p className="font-mono text-6xl font-light tabular-nums tracking-tight">
                            {displayProgress}
                            <span className="text-2xl text-primary/50">%</span>
                        </p>
                        <div className="h-px w-48 overflow-hidden bg-primary/15">
                            <div
                                className="h-full w-full origin-left bg-primary"
                                style={{
                                    transform: `scaleX(${displayProgress / 100})`,
                                }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ---------- Desktop navigation ---------- */}
            <motion.header
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
                className="absolute inset-x-0 top-6 hidden justify-center lg:flex">
                <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-primary/10 bg-background/50 p-1.5 shadow-lg shadow-black/5 backdrop-blur-xl">
                    {NAV_ITEMS.map((item) => {
                        const active = isHome && section === item.section;
                        return (
                            <button
                                key={item.label}
                                type="button"
                                onClick={() => goTo(item.section)}
                                className={`relative rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-300 ${
                                    active
                                        ? "text-primary-foreground"
                                        : "text-primary/70 hover:text-primary"
                                }`}>
                                {active && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="absolute inset-0 rounded-full bg-primary"
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 34,
                                        }}
                                    />
                                )}
                                <span className="relative">{item.label}</span>
                            </button>
                        );
                    })}
                    <span className="mx-1 h-4 w-px bg-primary/15" />
                    <ThemeToggle />
                </nav>
            </motion.header>

            {/* ---------- Mobile navigation ---------- */}
            <div className="absolute right-5 top-5 z-40 flex items-center gap-2 lg:hidden">
                <button
                    type="button"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    onClick={() => setOpen((prev) => !prev)}
                    className="pointer-events-auto relative flex h-10 w-10 items-center justify-center rounded-full border border-primary/10 bg-background/60 text-primary backdrop-blur-xl transition-colors duration-300 hover:bg-primary/10">
                    <MenuIcon
                        className={`absolute h-5 w-5 transition-all duration-300 ease-out ${
                            open
                                ? "rotate-90 scale-0 opacity-0"
                                : "rotate-0 scale-100 opacity-100"
                        }`}
                    />
                    <X
                        className={`absolute h-5 w-5 transition-all duration-300 ease-out ${
                            open
                                ? "rotate-0 scale-100 opacity-100"
                                : "-rotate-90 scale-0 opacity-0"
                        }`}
                    />
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            key="backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            onClick={() => setOpen(false)}
                            className="pointer-events-auto absolute inset-0 z-20 bg-black/30 backdrop-blur-sm lg:hidden"
                        />
                        <motion.aside
                            key="drawer"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.6, ease: EASE_OUT }}
                            className="pointer-events-auto absolute inset-y-0 right-0 z-30 flex w-[min(320px,85vw)] flex-col justify-between border-l border-primary/10 bg-background/90 px-8 pb-8 pt-24 backdrop-blur-xl lg:hidden">
                            <ul className="flex flex-col gap-1">
                                {NAV_ITEMS.map((item, index) => {
                                    const active =
                                        isHome && section === item.section;
                                    return (
                                        <motion.li
                                            key={item.label}
                                            initial={{ opacity: 0, x: 24 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{
                                                duration: 0.5,
                                                ease: EASE_OUT,
                                                delay: 0.15 + index * 0.06,
                                            }}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    goTo(item.section)
                                                }
                                                className={`group flex w-full items-baseline gap-4 py-2 text-left text-3xl font-medium tracking-tight transition-colors duration-300 ${
                                                    active
                                                        ? "text-primary"
                                                        : "text-primary/50 hover:text-primary"
                                                }`}>
                                                <span className="font-mono text-xs text-primary/40">
                                                    0{index + 1}
                                                </span>
                                                {item.label}
                                            </button>
                                        </motion.li>
                                    );
                                })}
                            </ul>
                            <div className="flex items-center justify-between border-t border-primary/10 pt-4">
                                <span className="eyebrow">Theme</span>
                                <ThemeToggle />
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
