import plugin from 'tailwindcss/plugin';
import { defaultContainers, defaultScreens } from './config.js';
function resolvePadding(padding, screen) {
    if (typeof padding === 'string')
        return padding;
    if (padding && typeof padding === 'object') {
        if (screen && padding[screen])
            return padding[screen];
        return padding.DEFAULT ?? '0rem';
    }
    return '0rem';
}
/** `default` → `.container`; any other key `foo` → `.container-foo`. */
function classFor(name) {
    return name === 'default' ? '.container' : `.container-${name}`;
}
/** `default` → `--container`; any other key `foo` → `--container-foo`. */
function varFor(name) {
    return name === 'default' ? '--container' : `--container-${name}`;
}
/** Content width available inside the gutters: `max-width − (padding * 2)`. */
function contentWidth(maxWidth, padding) {
    if (padding === '0rem' || padding === '0')
        return maxWidth;
    return `calc(${maxWidth} - (${padding} + ${padding}))`;
}
/**
 * Pull breakpoints from the project's resolved theme (`@theme --breakpoint-*`,
 * or a legacy `theme.screens`). Returns null when none are usable.
 */
function screensFromTheme(theme) {
    const raw = theme('screens');
    if (!raw || typeof raw !== 'object')
        return null;
    const out = {};
    for (const [key, value] of Object.entries(raw)) {
        if (key === '__CSS_VALUES__')
            continue;
        if (typeof value === 'string')
            out[key] = value;
    }
    return Object.keys(out).length > 0 ? out : null;
}
/**
 * Build the Tailwind plugin. Call with no arguments for the defaults, or pass
 * your own `containers` / `screens` to customize. When `screens` is omitted the
 * plugin reads the project's own `@theme` breakpoints (falling back to
 * Tailwind's built-in breakpoints).
 */
export function containers(options = {}) {
    const containerDefs = options.containers ?? defaultContainers;
    return plugin(({ addComponents, addBase, theme }) => {
        const screens = options.screens ?? screensFromTheme(theme) ?? defaultScreens;
        const screenEntries = Object.entries(screens);
        const components = {};
        const rootStyle = {};
        for (const [name, config] of Object.entries(containerDefs)) {
            const className = classFor(name);
            const varName = varFor(name);
            const basePadding = resolvePadding(config.padding);
            // Base class styles; responsive rules are nested inside as @media blocks (v4 requires this).
            const style = { width: '100%' };
            if (config.center !== false)
                style.marginInline = 'auto';
            style.paddingInline = basePadding;
            // Base CSS variable (before any max-width kicks in).
            rootStyle[varName] =
                basePadding === '0rem' || basePadding === '0'
                    ? '100%'
                    : `calc(100% - (${basePadding} + ${basePadding}))`;
            for (const [screen, minWidth] of screenEntries) {
                const maxWidth = config.maxWidth?.[screen];
                if (!maxWidth)
                    continue;
                const screenPadding = resolvePadding(config.padding, screen);
                const mq = `@media (min-width: ${minWidth})`;
                // Nest the responsive max-width inside the class rule.
                const classMedia = { ...(style[mq] ?? {}), maxWidth };
                if (config.padding && typeof config.padding === 'object' && config.padding[screen]) {
                    classMedia.paddingInline = screenPadding;
                }
                style[mq] = classMedia;
                // Nest the responsive variable inside :root.
                rootStyle[mq] = { ...(rootStyle[mq] ?? {}), [varName]: contentWidth(maxWidth, screenPadding) };
            }
            components[className] = style;
        }
        addComponents(components);
        addBase({ ':root': rootStyle });
    });
}
/** Ready-to-use plugin with the default sizes (for `@plugin "tailwind-containers"`). */
export default containers();
