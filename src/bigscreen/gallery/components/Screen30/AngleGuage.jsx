import { useEffect, useState } from 'react'
import ProjectTitle from './ProjectTitle'

const TITLE = {
  order: '02',
  en: 'environmental monitoring',
  cn: '变桨系统',
}

export default function AngleGuage() {
  const [rotate, setRotate] = useState('rotate(15deg)')

  useEffect(() => {
    const timer = setInterval(() => {
      setRotate(`rotate(${Math.random() * 90}deg)`)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="s30-angle-guage">
      <ProjectTitle options={TITLE} />
      <div className="s30-dial">
        <div className="s30-dial-face" />
        <div className="s30-dial-ticks" />
        <div className="s30-dial-pointer" style={{ transform: rotate }} />
        <div className="s30-dial-center" />
      </div>
    </div>
  )
}
