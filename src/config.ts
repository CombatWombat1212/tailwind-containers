import type { ContainerConfig, Screens } from './types.js'

/** Tailwind CSS v4 default breakpoints. */
export const defaultScreens: Screens = {
  sm: '40rem', // 640px
  md: '48rem', // 768px
  lg: '64rem', // 1024px
  xl: '80rem', // 1280px
  '2xl': '96rem', // 1536px
}

/**
 * Default container sizes.
 *
 * `default` powers the base `.container` — change its `maxWidth` to retune the
 * whole site's default width. The others are just examples; edit, add, or
 * remove freely (each key becomes `.container-<key>`).
 */
export const defaultContainers: Record<string, ContainerConfig> = {
  default: {
    center: true,
    padding: { DEFAULT: '1.5rem' },
    maxWidth: { sm: '40rem', md: '48rem', lg: '64rem', xl: '72rem', '2xl': '80rem' },
  },
  wide: {
    center: true,
    padding: { DEFAULT: '1.5rem' },
    maxWidth: { sm: '40rem', md: '48rem', lg: '72rem', xl: '84rem', '2xl': '96rem' },
  },
  narrow: {
    center: true,
    padding: { DEFAULT: '1.5rem' },
    maxWidth: { sm: '36rem', md: '42rem', lg: '48rem', xl: '56rem', '2xl': '64rem' },
  },
}
