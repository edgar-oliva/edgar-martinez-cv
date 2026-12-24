import type { Icon } from '@phosphor-icons/react';

/** Two-tone icon inside a double ring. `lg` is used on the skill cards. */
export default function SectionIcon({ icon: Glyph, size = 'md' }: { icon: Icon; size?: 'md' | 'lg' }) {
    return (
        <div
            className={`flex-shrink-0 flex items-center justify-center rounded-full border-[1.5px] border-current text-blue-600 dark:text-blue-400 outline outline-1 outline-offset-[3px] outline-blue-600/35 dark:outline-blue-400/35 ${
                size === 'lg' ? 'w-12 h-12' : 'w-10 h-10'
            }`}
        >
            <Glyph size={size === 'lg' ? 28 : 24} weight="duotone" aria-hidden="true" />
        </div>
    );
}
