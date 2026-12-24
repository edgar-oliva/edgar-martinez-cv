/** EM mark. The right peak of the M rises like a forecast line. Same drawing as public/favicon.svg. */
export default function Monogram({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3.4" aria-hidden="true">
            <path d="M13 8.700H4.700v16.600H13M4.700 17H11.500" />
            <path d="M17 27V12l5.500 7L28.300 7v20" strokeLinejoin="round" />
        </svg>
    );
}
