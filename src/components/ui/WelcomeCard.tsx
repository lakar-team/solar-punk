'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { categories } from '@/data/projects';

// One line per planet, in the same words as the portfolio guide.
const ONE_LINERS: Record<string, string> = {
    architecture: 'Built-environment work: practice, building energy and research.',
    digital: 'AI, software and engineering tools.',
    products: 'Books, merchandise and media.',
    teaching: 'Teaching and cultural exchange across Malaysia and Japan.',
};

interface WelcomeCardProps {
    open: boolean;
    onClose: () => void;
    onPickCategory: (id: string) => void;
    onPickSun: () => void;
}

const rowClass =
    'group flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none';

const ctaClass =
    'inline-flex items-center justify-center rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-300 transition-colors hover:bg-amber-500/20 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400';

/**
 * First-visit explainer: what the sun / planets / moons mean, plus quick links
 * for people in a hurry (CVs, LinkedIn, email). Dismissible, and reopened from
 * the "How this works" button in the header.
 */
export default function WelcomeCard({ open, onClose, onPickCategory, onPickSun }: WelcomeCardProps) {
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <div className="pointer-events-none absolute inset-x-4 bottom-24 z-30 flex justify-center md:inset-x-[200px] md:bottom-8">
                    <motion.div
                        role="dialog"
                        aria-label="How this portfolio works"
                        data-testid="welcome-card"
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.3 }}
                        className="pointer-events-auto max-h-[70vh] w-full max-w-[760px] overflow-y-auto rounded-2xl border border-white/15 bg-black/80 p-5 shadow-2xl backdrop-blur-md md:p-6"
                    >
                        <div className="mb-3 flex items-start justify-between gap-4">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-400">How this works</p>
                                <p className="mt-1 text-sm leading-relaxed text-white/80">
                                    This portfolio is a small solar system. Pick a planet to see its projects, or ask AIBO.
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                aria-label="Close"
                                className="shrink-0 rounded-full border border-white/20 px-2.5 py-1 text-xs text-white/70 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
                            {/* Legend — each row is also a shortcut */}
                            <div className="-mx-3 flex flex-col">
                                <button onClick={onPickSun} className={rowClass}>
                                    <span
                                        aria-hidden="true"
                                        className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                                    />
                                    <span className="text-sm leading-snug">
                                        <span className="font-semibold text-white">The Sun</span>
                                        <span className="text-white/65"> — me. Start here: profile &amp; CV</span>
                                    </span>
                                </button>
                                {categories.map(c => (
                                    <button key={c.id} onClick={() => onPickCategory(c.id)} className={rowClass}>
                                        <span
                                            aria-hidden="true"
                                            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                                            style={{ background: c.color }}
                                        />
                                        <span className="text-sm leading-snug">
                                            <span className="font-semibold text-white">{c.name}</span>
                                            <span className="text-white/65"> — {ONE_LINERS[c.id] ?? ''}</span>
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {/* In a hurry */}
                            <div className="flex flex-col gap-2">
                                <p className="text-[11px] font-semibold uppercase tracking-widest text-white/50">In a hurry?</p>
                                <a href="/cv/tech" target="_blank" rel="noopener noreferrer" className={ctaClass}>
                                    View CV: Tech
                                </a>
                                <a href="/cv/aec" target="_blank" rel="noopener noreferrer" className={ctaClass}>
                                    View CV: Architecture &amp; MEP
                                </a>
                                <p className="mt-1 text-xs text-white/60">
                                    <a
                                        href="https://www.linkedin.com/in/adam-raman/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline decoration-white/30 underline-offset-2 hover:text-amber-300"
                                    >
                                        LinkedIn
                                    </a>
                                    {' · '}
                                    <a
                                        href="mailto:adam.m.raman@gmail.com"
                                        className="underline decoration-white/30 underline-offset-2 hover:text-amber-300"
                                    >
                                        Email
                                    </a>
                                    {' · '}
                                    <a
                                        href="/guide"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline decoration-white/30 underline-offset-2 hover:text-amber-300"
                                    >
                                        Full guide
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                            <button
                                onClick={onClose}
                                className="rounded-full border border-white/25 px-5 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80 transition-colors hover:border-amber-500/50 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                            >
                                Got it
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
