import { profile, stack } from '../data'
import { useReveal } from '../hooks'

export function About() {
  const r = useReveal<HTMLParagraphElement>()
  return (
    <section className="s" id="about">
      <div className="about">
        <h2>About</h2>
        <p ref={r} className="rv ph">{profile.bio}</p>
      </div>
    </section>
  )
}

export function Stack() {
  const r = useReveal<HTMLDivElement>()
  return (
    <section className="s" id="stack">
      <div className="head">
        <h2>Stack</h2>
        <p>What I build with today, what I'm learning now, and where I'm heading next.</p>
      </div>
      <div ref={r} className="stack rv">
        {stack.map(col => (
          <div key={col.title} className={col.now ? 'now' : undefined}>
            <h3>{col.title}</h3>
            <small>{col.note}</small>
            <ul>{col.items.map(i => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const r = useReveal<HTMLAnchorElement>()
  return (
    <section className="s" id="contact" style={{ borderBottom: 0 }}>
      <div className="head">
        <h2>Contact</h2>
        <p>Open to frontend roles, internships and freelance work.</p>
      </div>
      <a ref={r} className="mail rv" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="links">
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="mono">
      <span>{profile.name}</span>
      <span>{new Date().getFullYear()}</span>
    </footer>
  )
}
