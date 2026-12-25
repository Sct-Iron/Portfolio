import { profile } from '../data'
import HeroTitle from './HeroTitle'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <HeroTitle />

      <div className="hero-mid">
        {profile.photo
          ? <div className="photo"><img src={profile.photo} alt={profile.name} /></div>
          : <div className="photo mono">Your photo here</div>}
      </div>

      <div className="strip mono">
        <span>{profile.role}</span><span>{profile.status}</span><span>Scroll</span>
      </div>
    </header>
  )
}
