import { useState, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, Boxes, ChevronLeft, ChevronRight, TrendingUp, type LucideIcon } from 'lucide-react';
import { GlowingEffect } from './ui/glowing-effect';

const cards: { title: string; icon: LucideIcon; sections: { label?: string; items: string[] }[] }[] = [
    {
        title: 'Forecasting & Planning',
        icon: TrendingUp,
        sections: [
            { items: ['Demand Forecasting', 'Scenario Planning', 'Price Elasticity Analysis', 'Market Impact Assessment', 'Market Share & Competitive Analysis'] },
        ],
    },
    {
        title: 'Digital Transformation & Data Analytics',
        icon: BarChart3,
        sections: [
            { items: ['Artificial Intelligence (AI)', 'Python', 'Power BI', 'Power Query', 'SQL', 'Data Analysis', 'Excel Automation', 'Data Visualization', 'AI-assisted HTML Dashboards'] },
        ],
    },
    {
        title: 'Tools, Platforms & Languages',
        icon: Boxes,
        sections: [
            { label: 'Tools & Platforms', items: ['Salesforce', 'SAP', 'Kinaxis', 'MicroStrategy'] },
            { label: 'Languages', items: ['English (C2)', 'Spanish (Native)'] },
        ],
    },
];

const count = cards.length;

/** Signed distance of a card to the centre, wrapped: -1, 0 or 1. */
const slotOf = (card: number, active: number) => ((card - active + 1 + count) % count) - 1;

const arrow = 'p-2.5 rounded-full border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer';

/** Endless carousel: the centre card is sharp, its neighbours shrink and blur. */
export default function SkillsCarousel() {
    const reduced = useReducedMotion();
    // The previous card tells which one wraps from one side to the other
    const [{ active, previous }, setPosition] = useState({ active: 0, previous: 0 });
    const goTo = (next: number) => setPosition((p) => (next === p.active ? p : { active: next, previous: p.active }));
    const move = (by: number) => setPosition((p) => ({ active: (p.active + by + count) % count, previous: p.active }));

    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
    };

    return (
        <div role="group" aria-roledescription="carousel" aria-label="Skills" onKeyDown={onKeyDown}>
            <motion.div
                className="grid justify-items-center py-4 touch-pan-y cursor-grab active:cursor-grabbing"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, { offset, velocity }) => {
                    if (offset.x < -60 || velocity.x < -400) move(1);
                    else if (offset.x > 60 || velocity.x > 400) move(-1);
                }}
            >
                {cards.map(({ title, icon: Icon, sections }, i) => {
                    const slot = slotOf(i, active);
                    const centre = slot === 0;
                    // This card changes sides: jump there unseen and fade in, instead of crossing behind the others
                    const wraps = Math.abs(slot - slotOf(i, previous)) > 1;
                    const opacity = centre ? 1 : 0.65;
                    return (
                        <motion.div
                            key={title}
                            className={`[grid-area:1/1] relative w-[84%] max-w-[460px] rounded-2xl p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 select-none ${
                                centre ? 'shadow-2xl dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)]' : 'shadow-md'
                            }`}
                            style={{ zIndex: centre ? 3 : wraps ? 1 : 2 }}
                            initial={false}
                            animate={{
                                x: `${slot * 72}%`,
                                scale: centre ? 1 : 0.82,
                                opacity: wraps && !reduced ? [0, opacity] : opacity,
                                filter: centre ? 'blur(0px)' : 'blur(3px)',
                            }}
                            transition={
                                reduced
                                    ? { duration: 0 }
                                    : wraps
                                      ? { duration: 0, opacity: { duration: 0.3, delay: 0.12, ease: 'easeOut' } }
                                      : { type: 'spring', stiffness: 210, damping: 26 }
                            }
                            onTap={() => !centre && goTo(i)}
                        >
                            <GlowingEffect disabled={!centre} spread={30} blur={0} borderWidth={1} />
                            <div className="w-12 h-12 mb-5 rounded-xl bg-gradient-to-br from-blue-600 to-slate-700 flex items-center justify-center shadow-md">
                                <Icon className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="font-bold text-gray-900 dark:text-white text-xl mb-4">{title}</h4>
                            {sections.map(({ label, items }, n) => (
                                <div key={label ?? title} className={n > 0 ? 'mt-5 pt-5 border-t border-slate-200 dark:border-white/10' : ''}>
                                    {label && (
                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3">{label}</p>
                                    )}
                                    <ul className="flex flex-wrap gap-2">
                                        {items.map((skill) => (
                                            <li
                                                key={skill}
                                                className="px-3 py-1 text-sm font-medium rounded-md border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300"
                                            >
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </motion.div>
                    );
                })}
            </motion.div>

            <div className="flex items-center justify-center gap-3 mt-4">
                <button type="button" className={arrow} onClick={() => move(-1)} aria-label="Previous skill group">
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex">
                    {cards.map(({ title }, i) => (
                        <button
                            key={title}
                            type="button"
                            onClick={() => goTo(i)}
                            aria-label={title}
                            aria-current={i === active}
                            className="px-1.5 py-4 cursor-pointer"
                        >
                            <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-blue-600 dark:bg-blue-400' : 'w-2 bg-slate-300 dark:bg-slate-600'}`} />
                        </button>
                    ))}
                </div>
                <button type="button" className={arrow} onClick={() => move(1)} aria-label="Next skill group">
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
