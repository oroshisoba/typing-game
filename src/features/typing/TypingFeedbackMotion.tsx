import { motion } from 'motion/react'

type TypingFeedbackMotionProps = {
  reducedMotion: boolean
  state: 'idle' | 'correct' | 'completed'
}

export function TypingFeedbackMotion({
  reducedMotion,
  state,
}: TypingFeedbackMotionProps) {
  const message = state === 'completed' ? 'できた！' : state === 'correct' ? 'いいね！' : 'がんばろう！'

  if (reducedMotion) {
    return <p>{message}</p>
  }

  return (
    <motion.p
      initial={{ scale: 0.98, opacity: 0.9 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {message}
    </motion.p>
  )
}
