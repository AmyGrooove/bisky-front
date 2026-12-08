import { createLucideIcon } from 'lucide-react'

const LoadingIcon = createLucideIcon({
  name: 'loading',
  size: 24,
  node: [
    [
      'circle',
      {
        cx: 12,
        cy: 12,
        r: 8.4,
        key: 'ring',
        strokeDasharray: '39.36 13.68',
        strokeLinecap: 'round',
        strokeWidth: 2.4,
      },
    ],
  ],
})

export { LoadingIcon }
