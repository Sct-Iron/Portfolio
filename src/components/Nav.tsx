import { profile } from '../data'

export default function Nav() {
  return (
    <nav>
      <a className="brand" href="#top">{profile.name}</a>
      <ul>
        <li><a href="#work">Work</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#stack">Stack</a></li>
      </ul>
      <a className="btn" href="#contact">Get in touch</a>
    </nav>
  )
}
