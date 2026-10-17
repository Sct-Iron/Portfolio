import { profile } from '../data'
import { useClock } from '../hooks'
import HeroTitle from './HeroTitle'

export default function Hero() {
  const time = useClock()
  return (
    <header className="hero" id="top">
      <div className="hero-top mono">
        <div className="clock"><i />Nigeria, WAT<b>{time}</b></div>
      </div>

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
