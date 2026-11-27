import { useState } from 'react'
import { UserRound } from 'lucide-react'
import { profile } from '../data/portfolio'

const portraits = import.meta.glob('/public/images/profile/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

export function Portrait() {
  const [unavailable, setUnavailable] = useState(!portraits[`/public${profile.portrait}`])
  return <figure className="portrait">
    <div className="portrait-image">
      {!unavailable && <img src={profile.portrait} alt="Ganesh Laxman Donawad" onError={() => setUnavailable(true)} />}
      {unavailable && <div className="portrait-placeholder" role="img" aria-label="Portrait placeholder for Ganesh Donawad">
        <span className="portrait-cross top-left">+</span><span className="portrait-cross bottom-right">+</span>
        <UserRound size={41} strokeWidth={.8} aria-hidden="true" />
        <span className="mono">PORTRAIT TO COME</span>
      </div>}
    </div>
    <figcaption><span>THE HUMAN BEHIND THE CODE</span><span className="mono">GD.</span></figcaption>
  </figure>
}
