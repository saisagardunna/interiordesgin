'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 })

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none h-[2px]">
      <motion.div style={{ scaleX }} className="h-full bg-[var(--brass)] origin-left" />
    </div>
  )
}
