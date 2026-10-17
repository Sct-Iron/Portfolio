import { useTypewriter } from '../hooks/useTypewriter'

const phrases = [
  'Favour Echem.',
  'A Developer.',
  'A Critical Thinker.',
  'A Problem Solver.',
] as const

export default function HeroTitle() {
  const typedPhrase = useTypewriter(phrases)

  return (
    <h1 className="name">
      <span className="sr-only">
        I am Favour Echem, A Developer, A Critical Thinker, and A Problem Solver.
      </span>
      <span className="name-visual" aria-hidden="true">
        I am <span className="typed-phrase">{typedPhrase}</span>
      </span>
    </h1>
  )
}
