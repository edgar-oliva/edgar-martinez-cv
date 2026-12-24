/** EM mark in a double ring, matching SectionIcon. public/favicon.svg is the same drawing without the outer ring. */
export default function Monogram({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="16" cy="16" r="15.5" strokeOpacity=".35" />
            <circle cx="16" cy="16" r="12.7" strokeWidth="1.3" />
            <path strokeWidth="2.1" strokeLinejoin="round" d="M13.5 12H9.3v8h4.2M9.3 16h3.6M16 21v-9l3.4 4.8L22.8 12v9" />
        </svg>
    );
}
