import { useState, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, Boxes, ChevronLeft, ChevronRight, Languages, TrendingUp } from 'lucide-react';
import { GlowingEffect } from './ui/glowing-effect';

const groups = [
    {
        title: 'Digital Transformation & Data Analytics',
        icon: BarChart3,
        skills: ['Artificial Intelligence (AI)', 'Python', 'Power BI', 'Power Query', 'SQL', 'Data Analysis', 'Excel Automation', 'Data Visualization', 'AI-assisted HTML Dashboards'],
    },
    {
        title: 'Forecasting & Planning',
        icon: TrendingUp,
        skills: ['Demand Forecasting', 'Scenario Planning', 'Price Elasticity Analysis', 'Market Impact Assessment', 'Market Share & Competitive Analysis'],
    },
    {
        title: 'Business Tools & Platforms',
        icon: Boxes,
        skills: ['Salesforce', 'SAP', 'Kinaxis', 'MicroStrategy'],
    },
    {
        title: 'Languages',
        icon: Languages,
        skills: ['English (C2)', 'Spanish (Native)'],
    },
];

const count = groups.length;
const arrow = 'p-2.5 rounded-full border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer';

/** Endless carousel: the centre card is sharp, its neighbours shrink and blur. */
export default function SkillsCarousel() {
    const reduced = useReducedMotion();
    const [active, setActive] = useState(0);
    const move = (by: number) => setActive((a) => (a + by + count) % count);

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
                {groups.map(({ title, icon: Icon, skills }, i) => {
                    // Signed distance to the centre, wrapped: -1, 0, 1 or 2 (the hidden back card)
                    const slot = ((i - active + 1 + count) % count) - 1;
                    const centre = slot === 0;
                    const back = slot === 2;
                    return (
                        <motion.div
                            key={title}
                            className={`[grid-area:1/1] relative w-[84%] max-w-[460px] rounded-2xl p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 select-none ${
                                centre ? 'shadow-2xl dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)]' : 'shadow-md'
                            }`}
                            style={{ zIndex: centre ? 3 : back ? 1 : 2, pointerEvents: back ? 'none' : 'auto' }}
                            initial={false}
                            animate={{
                                x: back ? '0%' : `${slot * 72}%`,
                                scale: centre ? 1 : back ? 0.65 : 0.82,
                                opacity: centre ? 1 : back ? 0 : 0.65,
                                filter: centre ? 'blur(0px)' : 'blur(3px)',
                            }}
                            transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 210, damping: 26 }}
                            onTap={() => !centre && setActive(i)}
                        >
                            <GlowingEffect disabled={!centre} spread={30} blur={0} borderWidth={1} />
                            <div className="w-12 h-12 mb-5 rounded-xl bg-gradient-to-br from-blue-600 to-slate-700 flex items-center justify-center shadow-md">
                                <Icon className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="font-bold text-gray-900 dark:text-white text-xl mb-4">{title}</h4>
                            <ul className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <li
                                        key={skill}
                                        className="px-3 py-1 text-sm font-medium rounded-md border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300"
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    );
                })}
            </motion.div>

            <div className="flex items-center justify-center gap-3 mt-4">
                <button type="button" className={arrow} onClick={() => move(-1)} aria-label="Previous skill group">
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex">
                    {groups.map(({ title }, i) => (
                        <button
                            key={title}
                            type="button"
                            onClick={() => setActive(i)}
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
