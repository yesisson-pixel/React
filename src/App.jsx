import React from 'react'

const frequencies = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88]

function useAudioContext() {
  const ctxRef = React.useRef(null)
  function getCtx() {
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    return ctxRef.current
  }
  return getCtx
}

export default function App() {
  const getCtx = useAudioContext()

  function playTone(freq, length = 0.6) {
    const ctx = getCtx()
    const now = ctx.currentTime
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(freq, now)
    g.gain.setValueAtTime(0.0001, now)
    g.gain.exponentialRampToValueAtTime(0.5, now + 0.01)
    o.connect(g)
    g.connect(ctx.destination)
    o.start(now)
    g.gain.exponentialRampToValueAtTime(0.0001, now + length)
    o.stop(now + length + 0.02)
  }

  return (
    <div className="app">
      <h1>Sound Buttons</h1>
      <p>Click a button to play a tone.</p>
      <div className="grid">
        {frequencies.map((f, i) => (
          <button
            key={i}
            className="tone"
            onClick={() => playTone(f)}
            aria-label={`Play ${f} Hz`}
          >
            {`Tone ${i + 1}`}
          </button>
        ))}
      </div>
      <footer>Built for Vercel deploy. Server listens on process.env.PORT for preview.</footer>
    </div>
  )
}
