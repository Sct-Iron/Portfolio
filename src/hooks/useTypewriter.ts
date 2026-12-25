import { useEffect, useState } from 'react'

type TypewriterOptions = {
  typeSpeed?: number
  deleteSpeed?: number
  pause?: number
}

type TypewriterPhase = 'typing' | 'deleting'

type TypewriterState = {
  phraseIndex: number
  text: string
  phase: TypewriterPhase
}

const reducedMotionQuery = '(prefers-reduced-motion : reduce)'

export function useTypewriter(
  phrases: readonly string[],
  { typeSpeed = 80, deleteSpeed = 40, pause = 1600 }: TypewriterOptions = {},
): string {
  const [state, setState] = useState<TypewriterState>({
    phraseIndex: 0,
    text: '',
    phase: 'typing',
  })
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches,
  )
  const [visible, setVisible] = useState(
    () => typeof document === 'undefined' || document.visibilityState === 'visible',
  )

  useEffect(() => {
    const motionPreference = window.matchMedia(reducedMotionQuery)
    const updateMotionPreference = () => setReducedMotion(motionPreference.matches)
    const updateVisibility = () => setVisible(document.visibilityState === 'visible')

    motionPreference.addEventListener('change', updateMotionPreference)
    document.addEventListener('visibilitychange', updateVisibility)
    updateMotionPreference()
    updateVisibility()

    return () => {
      motionPreference.removeEventListener('change', updateMotionPreference)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (reducedMotion || !visible || phrases.length === 0) return

    const phrase = phrases[state.phraseIndex] ?? phrases[0] ?? ''
    let timeout: ReturnType<typeof setTimeout>

    if (state.phase === 'typing') {
      if (state.text.length < phrase.length) {
        timeout = setTimeout(() => {
          setState(current => ({
            ...current,
            text: phrase.slice(0, current.text.length + 1),
          }))
        }, typeSpeed)
      } else {
        timeout = setTimeout(() => {
          setState(current => ({ ...current, phase: 'deleting' }))
        }, pause)
      }
    } else if (state.phase === 'deleting') {
      if (state.text.length > 0) {
        timeout = setTimeout(() => {
          setState(current => ({
            ...current,
            text: current.text.slice(0, -1),
          }))
        }, deleteSpeed)
      } else {
        timeout = setTimeout(() => {
          setState(current => ({
            phraseIndex: (current.phraseIndex + 1) % phrases.length,
            text: '',
            phase: 'typing',
          }))
        }, 300)
      }
    }

    return () => clearTimeout(timeout)
  }, [deleteSpeed, pause, phrases, reducedMotion, state, typeSpeed, visible])

  return reducedMotion ? phrases[0] ?? '' : state.text
}
