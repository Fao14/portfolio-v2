import type { CSSProperties } from 'react'

// Sets the --delay variable used by the CSS animations in index.css
export const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties
