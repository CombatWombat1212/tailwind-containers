import type { ContainerConfig, Screens } from './types.js';
/** Tailwind CSS v4 default breakpoints. */
export declare const defaultScreens: Screens;
/**
 * Default container sizes.
 *
 * `default` powers the base `.container` — change its `maxWidth` to retune the
 * whole site's default width. The others are just examples; edit, add, or
 * remove freely (each key becomes `.container-<key>`).
 */
export declare const defaultContainers: Record<string, ContainerConfig>;
