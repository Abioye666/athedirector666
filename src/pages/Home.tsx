import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import heroImage from '@/imports/Home-page-1.png'

const font = "'GT Walsheim Trial', sans-serif"

const PREFIX = "Abioyê, the director, was born in Minas Gerais and is a designer specializing in "
const PHRASES = ['brand strategy', 'art direction', 'product design'] as const
const FULL = PREFIX + PHRASES.join(', ') + '.'

function ZoomWord({ word, suffix }: { word: string; suffix: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <span>
      <span
        style={{
          display: 'inline-block',
          transform: hovered ? 'scale(1.18)' : 'scale(1)',
          transition: 'transform 0.2s ease',
          cursor: 'default',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {word}
      </span>
      {suffix}
    </span>
  )
}

function TypewriterBio() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= FULL.length) return
    const t = setTimeout(() => setCount(c => c + 1), 32)
    return () => clearTimeout(t)
  }, [count])

  const typed = FULL.slice(0, count)
  const done = count >= FULL.length

  if (!done) {
    return <span>{typed}</span>
  }

  return (
    <>
      {PREFIX}
      {PHRASES.map((phrase, i) => (
        <ZoomWord
          key={phrase}
          word={phrase}
          suffix={i < PHRASES.length - 1 ? ', ' : '.'}
        />
      ))}
    </>
  )
}

export default function Home() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100dvh',
        overflow: 'hidden',
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Bio — top-left */}
      <p
        style={{
          position: 'absolute',
          top: 'clamp(16px, 4vw, 64px)',
          left: 'clamp(16px, 4vw, 64px)',
          width: 'clamp(200px, 28vw, 340px)',
          fontFamily: font,
          fontWeight: 400,
          fontSize: '16px',
          lineHeight: 1.5,
          textAlign: 'justify',
          color: '#fff',
          opacity: 0.9,
          margin: 0,
        }}
      >
        <TypewriterBio />
      </p>

      {/* Nav — bottom-left */}
      <nav
        style={{
          position: 'absolute',
          bottom: 'clamp(16px, 4vw, 64px)',
          left: 'clamp(16px, 4vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {[
          { label: 'Work', to: '/work' },
          { label: 'About', to: '/about' },
          { label: 'Instagram', to: 'https://www.instagram.com/athedirector/', external: true },
        ].map(({ label, to, external }) =>
          external ? (
            <a
              key={label}
              href={to}
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: font, fontWeight: 400, fontSize: '16px', color: '#fff', textDecoration: 'none', opacity: 0.9 }}
            >
              {label}
            </a>
          ) : (
            <Link
              key={label}
              to={to}
              style={{ fontFamily: font, fontWeight: 400, fontSize: '16px', color: '#fff', textDecoration: 'none', opacity: 0.9 }}
            >
              {label}
            </Link>
          )
        )}
      </nav>
    </div>
  )
}
