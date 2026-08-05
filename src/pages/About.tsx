import { useEffect, useRef, useState } from 'react'
import AboutPage from '@/imports/AboutPage/index'

const DESIGN_WIDTH = 1440
const DESIGN_HEIGHT = 3980

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setScale(containerRef.current.offsetWidth / DESIGN_WIDTH)
      }
    }
    update()
    const ro = new ResizeObserver(update)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={containerRef} style={{ width: '100%', height: `${DESIGN_HEIGHT * scale}px`, overflow: 'hidden' }}>
      <div style={{ width: `${DESIGN_WIDTH}px`, height: `${DESIGN_HEIGHT}px`, transformOrigin: 'top left', transform: `scale(${scale})` }}>
        <AboutPage />
      </div>
    </div>
  )
}
