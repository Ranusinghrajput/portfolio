// Shared animation settings. Only opacity and transform are animated,
// so nothing here forces the browser to recalculate the layout.

export const viewport = { once: true, amount: 0.2 }

const ease = [0.22, 1, 0.36, 1]

const reveal = (hidden) => ({
  hidden: { opacity: 0, ...hidden },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, delay },
  }),
})

export const fadeUp = reveal({ y: 28 })
export const slideLeft = reveal({ x: -48 })
export const slideRight = reveal({ x: 48 })
export const scaleIn = reveal({ scale: 0.94 })

// A container that reveals its children one after another
export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}