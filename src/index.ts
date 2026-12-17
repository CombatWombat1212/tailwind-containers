import plugin from 'tailwindcss/plugin'
import { defaultContainers, defaultScreens } from './config.js'
import type { ContainerConfig, ContainersOptions, Padding, Screens } from './types.js'

function resolvePadding(padding: Padding | undefined, screen?: string): string {
  if (typeof padding === 'string') return padding
  if (padding && typeof padding === 'object') {
    if (screen && padding[screen]) return padding[screen]
    return padding.DEFAULT ?? '0rem'
  }
  return '0rem'
}

/** `default` → `.container`; any other key `foo` → `.container-foo`. */
function classFor(name: string): string {
  return name === 'default' ? '.container' : `.container-${name}`
}

/** `default` → `--container`; any other key `foo` → `--container-foo`. */
function varFor(name: string): string {
  return name === 'default' ? '--container' : `--container-${name}`
}

/** Content width available inside the gutters: `max-width − (padding * 2)`. */
function contentWidth(maxWidth: string, padding: string): string {
  if (padding === '0rem' || padding === '0') return maxWidth
  return `calc(${maxWidth} - (${padding} + ${padding}))`
}

/**
 * Pull breakpoints from the project's resolved theme (`@theme --breakpoint-*`,
 * or a legacy `theme.screens`). Returns null when none are usable.
 */
function screensFromTheme(theme: (path: string) => unknown): Screens | null {
  const raw = theme('screens')
  if (!raw || typeof raw !== 'object') return null
  const out: Screens = {}
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (key === '__CSS_VALUES__') continue
    if (typeof value === 'string') out[key] = value
  }
  return Object.keys(out).length > 0 ? out : null
}

/**
 * Build the Tailwind plugin. Call with no arguments for the defaults, or pass
 * your own `containers` / `screens` to customize. When `screens` is omitted the
 * plugin reads the project's own `@theme` breakpoints (falling back to
 * Tailwind's built-in breakpoints).
 */
export function containers(options: ContainersOptions = {}) {
  const containerDefs = options.containers ?? defaultContainers

  return plugin(({ addComponents, addBase, theme }) => {
    const screens: Screens = options.screens ?? screensFromTheme(theme) ?? defaultScreens
    const screenEntries = Object.entries(screens)


    const components: Record<string, any> = {}
    const rootStyle: Record<string, any> = {}

    for (const [name, config] of Object.entries(containerDefs) as [string, ContainerConfig][]) {
      const className = classFor(name)
      const varName = varFor(name)
      const basePadding = resolvePadding(config.padding)

      // Base class styles; responsive rules are nested inside as @media blocks (v4 requires this).
      const style: Record<string, any> = { width: '100%' }
      if (config.center !== false) style.marginInline = 'auto'
      style.paddingInline = basePadding

      // Base CSS variable (before any max-width kicks in).
      rootStyle[varName] =
        basePadding === '0rem' || basePadding === '0'
          ? '100%'
          : `calc(100% - (${basePadding} + ${basePadding}))`

      for (const [screen, minWidth] of screenEntries) {
        const maxWidth = config.maxWidth?.[screen]
        if (!maxWidth) continue

        const screenPadding = resolvePadding(config.padding, screen)
        const mq = `@media (min-width: ${minWidth})`

        // Nest the responsive max-width inside the class rule.
        const classMedia: Record<string, string> = { ...(style[mq] ?? {}), maxWidth }
        if (config.padding && typeof config.padding === 'object' && config.padding[screen]) {
          classMedia.paddingInline = screenPadding
        }
        style[mq] = classMedia

        // Nest the responsive variable inside :root.
        rootStyle[mq] = { ...(rootStyle[mq] ?? {}), [varName]: contentWidth(maxWidth, screenPadding) }
      }

      components[className] = style
    }

    addComponents(components as any)
    addBase({ ':root': rootStyle } as any)
  })
}

/** Ready-to-use plugin with the default sizes (for `@plugin "tailwind-containers"`). */
export default containers()
