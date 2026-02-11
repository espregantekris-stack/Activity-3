import { motion } from 'framer-motion'

const MotionMain = motion.main

function PageShell({ children }) {
  return (
    <MotionMain
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6"
    >
      {children}
    </MotionMain>
  )
}

export default PageShell
