import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { inkTransition } from '../lib/ink-transition';
import { IconSwap } from './ui/icon-swap';

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') === 'dark' ||
                (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        }
        return false;
    });

    const apply = (dark: boolean) => {
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    };

    useEffect(() => apply(isDark), [isDark]);

    // The class changes inside the update, so the browser captures the new theme
    const toggle = (button: Element) =>
        inkTransition(button, () => {
            apply(!isDark);
            setIsDark(!isDark);
        });

    return (
        <button
            onClick={(e) => toggle(e.currentTarget)}
            className="flex p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle theme"
        >
            <IconSwap id={isDark ? 'sun' : 'moon'}>
            {isDark ? (
                <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
                <Moon className="w-5 h-5 text-gray-700" />
            )}
            </IconSwap>
        </button>
    );
}
