export const animations = {
  fadeInUp: {
    from: { opacity: 0, y: 50 },
    to: { opacity: 1, y: 0 },
  },

  fadeInLeft: {
    from: { opacity: 0, x: -80 },
    to: { opacity: 1, x: 0 },
  },

  fadeInRight: {
    from: { opacity: 0, x: 80 },
    to: { opacity: 1, x: 0 },
  },

  fadeInDown: {
    from: { opacity: 0, y: -50 },
    to: { opacity: 1, y: 0 },
  },

  zoomIn: {
    from: { opacity: 0, scale: 0.5 },
    to: { opacity: 1, scale: 1 },
  },
   zoomOut: {
    from: { opacity: 0, scale: 1.5 },
    to: { opacity: 1, scale: 1 },
  },
} as const

export type AnimationType = keyof typeof animations