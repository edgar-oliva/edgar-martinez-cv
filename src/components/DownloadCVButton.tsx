import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import CVDocument from './CVDocument';
import { FlipText } from './ui/flip-text';
import { IconSwap } from './ui/icon-swap';

const cvDocument = <CVDocument />;

/** Download link that turns green, draws a check and pulses once on click. */
export default function DownloadCVButton() {
    const reduced = useReducedMotion();
    const [hovered, setHovered] = useState(false);
    const [done, setDone] = useState(false);
    const timer = useRef<number>();

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const confirm = () => {
        setDone(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setDone(false), 2200);
    };

    return (
        <motion.div
            className="relative"
            animate={done && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
        >
            {done && !reduced && (
                <motion.span
                    className="absolute inset-0 rounded-xl border-2 border-emerald-500 pointer-events-none"
                    initial={{ opacity: 0.7, scale: 1 }}
                    animate={{ opacity: 0, scale: 1.25 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                />
            )}
            <PDFDownloadLink
                document={cvDocument}
                fileName="Edgar_Martinez_CV.pdf"
                className={`flex items-center gap-2 px-5 py-2.5 border rounded-xl transition-all duration-200 cursor-pointer font-medium ${
                    done
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-transparent border-blue-400/30 text-slate-700 dark:text-slate-300 hover:border-blue-400/70 hover:text-blue-400 hover:bg-blue-400/5'
                }`}
                onClick={confirm}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {({ loading }) => (
                    <>
                        <IconSwap id={done ? 'done' : 'download'}>
                            {done ? (
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <motion.path
                                        d="M4 12.5l5.5 5.5L20 6.5"
                                        initial={{ pathLength: reduced ? 1 : 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
                                    />
                                </svg>
                            ) : (
                                <Download className="w-4 h-4" />
                            )}
                        </IconSwap>
                        {done ? (
                            <span role="status">Downloaded</span>
                        ) : (
                            <FlipText text={loading ? 'Loading...' : 'Download CV'} isHovered={hovered} />
                        )}
                    </>
                )}
            </PDFDownloadLink>
        </motion.div>
    );
}
