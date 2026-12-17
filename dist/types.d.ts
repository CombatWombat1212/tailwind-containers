/** Breakpoint name → min-width (e.g. `{ md: '48rem' }`). */
export type Screens = Record<string, string>;
/** Horizontal padding: a single value, or one keyed by breakpoint with a `DEFAULT`. */
export type Padding = string | ({
    DEFAULT?: string;
} & Record<string, string>);
export interface ContainerConfig {
    /** Center the container with auto side margins. Default `true`. */
    center?: boolean;
    /** Horizontal gutter (`padding-inline`). */
    padding?: Padding;
    /** Max width per breakpoint name. Keys should match `screens`. */
    maxWidth?: Record<string, string>;
}
export interface ContainersOptions {
    /**
     * Named container sizes. The `default` entry powers the base `.container`
     * class and the `--container` variable; every other key `foo` becomes
     * `.container-foo` / `--container-foo`.
     */
    containers?: Record<string, ContainerConfig>;
    /**
     * Breakpoints for the responsive media queries. When omitted, the plugin
     * reads the project's own `@theme` breakpoints (`--breakpoint-*`), then falls
     * back to Tailwind's built-in breakpoints.
     */
    screens?: Screens;
}
