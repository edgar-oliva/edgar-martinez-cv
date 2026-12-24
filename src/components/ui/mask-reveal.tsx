import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

/** Section title that slides up from behind a mask. */
export function MaskedTitle({ children }: { children: ReactNode }) {
    const reduced = useReducedMotion();
    return (
        <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white overflow-hidden pb-1 -mb-1">
            <motion.span
                className="block"
                variants={reduced ? undefined : { hidden: { y: '115%' }, show: { y: 0 } }}
                transition={{ duration: 0.7, ease }}
            >
                {children}
            </motion.span>
        </h3>
    );
}

/** Uncovers its content from top to bottom when it scrolls into view. */
export function MaskedReveal({ children }: { children: ReactNode }) {
    const reduced = useReducedMotion();
    if (reduced) return <div>{children}</div>;
    return (
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
            <motion.div
                // The final negative inset leaves room for the card shadow
                variants={{
                    hidden: { clipPath: 'inset(0px 0px 100% 0px)', y: 24 },
                    show: { clipPath: 'inset(-40px -40px -40px -40px)', y: 0 },
                }}
                transition={{ duration: 0.8, ease }}
            >
                {children}
            </motion.div>
        </motion.div>
    );
}
