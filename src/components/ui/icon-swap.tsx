import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/** Crossfades between icons with scale + blur. Change `id` to swap. */
export function IconSwap({ id, children }: { id: string; children: ReactNode }) {
    const reduced = useReducedMotion();
    const away = reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4, filter: 'blur(6px)' };
    return (
        // Both icons share one grid cell, so they overlap during the crossfade
        <span className="inline-grid place-items-center">
            <AnimatePresence initial={false}>
                <motion.span
                    key={id}
                    className="[grid-area:1/1]"
                    initial={away}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={away}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                    {children}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}
