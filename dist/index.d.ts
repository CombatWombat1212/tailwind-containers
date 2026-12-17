import type { ContainersOptions } from './types.js';
/**
 * Build the Tailwind plugin. Call with no arguments for the defaults, or pass
 * your own `containers` / `screens` to customize. When `screens` is omitted the
 * plugin reads the project's own `@theme` breakpoints (falling back to
 * Tailwind's built-in breakpoints).
 */
export declare function containers(options?: ContainersOptions): import("tailwindcss/plugin").PluginWithConfig;
/** Ready-to-use plugin with the default sizes (for `@plugin "tailwind-containers"`). */
declare const _default: import("tailwindcss/plugin").PluginWithConfig;
export default _default;
