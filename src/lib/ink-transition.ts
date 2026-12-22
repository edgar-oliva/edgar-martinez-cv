import { flushSync } from 'react-dom';

const DURATION = 950;
const STEPS = 24;

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

function circle(cx: number, cy: number, r: number) {
    const q = Math.max(r, 0.01).toFixed(2);
    const d = (2 * Number(q)).toFixed(2);
    // Sweep 1 winds like smoothLoop, so overlaps stay filled
    return `M${(cx - Number(q)).toFixed(2)} ${cy.toFixed(2)}a${q} ${q} 0 1 1 ${d} 0a${q} ${q} 0 1 1 -${d} 0Z`;
}

/** Smooth closed curve through the points (Catmull-Rom converted to Béziers). */
function smoothLoop(points: [number, number][]) {
    const at = (i: number) => points[(i + points.length) % points.length];
    const f = (n: number) => n.toFixed(1);
    let d = `M${f(points[0][0])} ${f(points[0][1])}`;
    for (let i = 0; i < points.length; i++) {
        const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
        d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    return d + 'Z';
}

/**
 * Clip-path keyframes for an ink blot growing from (x, y) until it covers the
 * viewport: a body with rounded, uneven fingers, and drops that land ahead of
 * it and are swallowed. Every frame has the same commands, so the browser can
 * interpolate between them.
 */
function inkFrames(x: number, y: number) {
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    // Fingers are flat-topped bumps around the body, so their tips stay round
    const fingers = Array.from({ length: 30 }, (_, i) => ({
        angle: ((i + rand(-0.4, 0.4)) / 30) * Math.PI * 2,
        width: rand(0.045, 0.1),
        height: rand(0.03, 0.2),
    }));
    const edge = Array.from({ length: 150 }, (_, i) => {
        const angle = (i / 150) * Math.PI * 2;
        const bump = Math.max(
            ...fingers.map((f) => {
                const away = Math.abs(Math.atan2(Math.sin(angle - f.angle), Math.cos(angle - f.angle)));
                return f.height * Math.exp(-((away / f.width) ** 4));
            }),
        );
        return { angle, bump: bump + 0.025 * Math.sin(angle * 5 + 1) };
    });
    const end = reach * 1.05;
    const drops = Array.from({ length: 90 }, () => {
        const small = Math.random() < 0.65;
        return {
            angle: rand(0, Math.PI * 2),
            distance: rand(0.08, 1) * reach,
            size: small ? rand(3, 11) : rand(12, 30),
            lead: rand(0.04, 0.16),
        };
    });

    return Array.from({ length: STEPS + 1 }, (_, step) => {
        const progress = easeInOut(step / STEPS);
        const radius = progress * end;
        const shapes = [
            smoothLoop(
                edge.map(({ angle, bump }) => {
                    // Fingers stop lengthening once the blot is large
                    const r = radius + bump * Math.min(radius, 520);
                    return [x + Math.cos(angle) * r, y + Math.sin(angle) * r];
                }),
            ),
        ];
        for (const d of drops) {
            // A drop swells shortly before the front reaches it
            const grown = Math.min(1, Math.max(0, (progress - (d.distance / end - d.lead)) / (d.lead * 0.6)));
            shapes.push(circle(x + Math.cos(d.angle) * d.distance, y + Math.sin(d.angle) * d.distance, d.size * Math.sqrt(grown)));
        }
        return `path("${shapes.join('')}")`;
    });
}

/** Runs `update`, spreading the resulting page like ink from the centre of `origin`. */
export function inkTransition(origin: Element, update: () => void) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof document.startViewTransition !== 'function') {
        update();
        return;
    }
    const root = document.documentElement;
    const box = origin.getBoundingClientRect();
    const frames = inkFrames(box.left + box.width / 2, box.top + box.height / 2);

    // Colour transitions would make the new theme fade in inside the ink
    root.classList.add('theme-switching');
    const transition = document.startViewTransition(() => flushSync(update));
    transition.ready
        .then(() => {
            root.animate({ clipPath: frames }, { duration: DURATION, easing: 'linear', fill: 'both', pseudoElement: '::view-transition-new(root)' });
        })
        .catch(() => {}); // Skipped (e.g. hidden tab): the theme has still changed
    transition.finished.finally(() => root.classList.remove('theme-switching'));
}
