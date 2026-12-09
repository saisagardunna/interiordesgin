'use client'

import { motion, useReducedMotion } from 'framer-motion'

const curtain = [0.76, 0, 0.24, 1] as const

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()

  return (
    <>
      {!reduce && (
        <>
          {/* brass under-layer lifts a beat later, leaving a foil edge */}
          <motion.div
            aria-hidden
            className="fixed inset-0 z-[9999] pointer-events-none bg-[var(--brass)]"
            initial={{ clipPath: 'inset(0 0 0 0)' }}
            animate={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 1, ease: curtain, delay: 0.42 }}
          />
          <motion.div
            aria-hidden
            className="fixed inset-0 z-[10000] pointer-events-none bg-[var(--kadappa)] flex items-center justify-center"
            initial={{ clipPath: 'inset(0 0 0 0)' }}
            animate={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.95, ease: curtain, delay: 0.3 }}
          >
            <span className="overflow-hidden block">
              <motion.span
                className="block font-serif italic text-[var(--chalk)] text-4xl md:text-6xl tracking-tight"
                initial={{ y: '110%' }}
                animate={{ y: ['110%', '0%', '0%', '-110%'] }}
                transition={{ duration: 1, times: [0, 0.35, 0.6, 1], ease: 'easeInOut' }}
              >
                Satwika
              </motion.span>
            </span>
          </motion.div>
        </>
      )}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      >
        {children}
      </motion.div>
    </>
  )
}
