// ── Flip text animation (letter-by-letter reveal on hover) ──────────────────
export const FlipText = ({ text, isHovered, hoverColor = '#FFFFFF' }: { text: string; isHovered: boolean; hoverColor?: string }) => (
    <span style={{ position: 'relative', display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}>
        <span style={{ display: 'block' }}>
            {text.split('').map((letter, i) => (
                <span
                    key={`o-${i}`}
                    style={{
                        display: 'inline-block',
                        transform: isHovered ? 'translateY(-100%)' : 'translateY(0)',
                        transition: `transform 0.25s ease-in-out ${0.025 * i}s`,
                    }}
                >
                    {letter === ' ' ? '\u00A0' : letter}
                </span>
            ))}
        </span>
        <span style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'block', color: hoverColor }}>
            {text.split('').map((letter, i) => (
                <span
                    key={`h-${i}`}
                    style={{
                        display: 'inline-block',
                        transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
                        transition: `transform 0.25s ease-in-out ${0.025 * i}s`,
                    }}
                >
                    {letter === ' ' ? '\u00A0' : letter}
                </span>
            ))}
        </span>
    </span>
);
