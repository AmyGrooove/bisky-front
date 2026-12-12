import { COLORS } from './COLORS'

const ITEMS = [...COLORS, ...COLORS].map((color, index) => (
  <div
    key={index}
    style={{
      backgroundColor: `var(--color-specific-${color})`,
      height: 180,
      width: 180,
    }}
  />
))

export { ITEMS }
