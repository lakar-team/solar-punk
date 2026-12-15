// A small rocket shown instead of the arrow while hovering anything in the 3D
// scene that can be clicked (sun, planets, moons), so it reads as "this is a link".
// The rocket is drawn pointing up-left so its nose sits on the click point.
const ROCKET_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">' +
    '<g transform="rotate(-45 16 16)" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round">' +
    '<path d="M13 23 L16 30 L19 23 Z" fill="#fbbf24"/>' +
    '<path d="M11 17 L6 24 L11 23 Z M21 17 L26 24 L21 23 Z" fill="#f97316"/>' +
    '<path d="M16 3 C20 8 21 14 21 19 L21 23 L11 23 L11 19 C11 14 12 8 16 3 Z" fill="#f1f5f9"/>' +
    '<circle cx="16" cy="12.5" r="2.4" fill="#38bdf8"/>' +
    '</g></svg>';

// 7,7 is where the rocket's nose lands after the rotation above.
const ROCKET_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(ROCKET_SVG)}") 7 7, pointer`;

/** Show the rocket cursor (or restore the default one). Safe to call during SSR. */
export function setClickableCursor(on: boolean) {
    if (typeof document === 'undefined') return;
    document.body.style.cursor = on ? ROCKET_CURSOR : '';
}
