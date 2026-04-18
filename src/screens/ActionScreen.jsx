import { useState, useEffect } from 'react'

export default function ActionScreen({ action, onComplete }) {
  const [secondsLeft, setSecondsLeft] = useState(action.duration * 60)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const total = action.duration * 60

  useEffect(() => {
    if (!started || done) return
    if (secondsLeft <= 0) {
      setDone(true)
      return
    }
    const t = setInterval(() => setSecondsLeft(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [started, secondsLeft, done])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const pct = ((total - secondsLeft) / total) * 100

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 fade-in">
        <div
          className="w-28 h-28 rounded-full flex items-center justify-center text-5xl mb-8"
          style={{ backgroundColor: '#0A2A10', border: '3px solid #22C55E' }}
        >
          ✅
        </div>
        <h2 className="text-2xl font-bold text-white mb-3 text-center">Ação concluída!</h2>
        <p className="text-gray-400 text-center mb-10">Seu intestino agradece. Continue o protocolo.</p>
        <button
          onClick={onComplete}
          className="w-full max-w-xs py-4 rounded-2xl text-white font-bold text-lg transition-all active:scale-95"
          style={{ backgroundColor: '#22C55E' }}
        >
          PRÓXIMA AÇÃO
        </button>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 max-w-lg mx-auto slide-up">
        <div className="text-7xl mb-6">{action.icon}</div>
        <h2 className="text-3xl font-bold text-white text-center mb-3 leading-tight">
          {action.title}
        </h2>
        <p className="text-gray-400 text-center text-base mb-3">{action.desc}</p>
        <div
          className="px-4 py-2 rounded-full text-sm font-medium mb-12"
          style={{ backgroundColor: '#1A1A1A', color: '#FACC15' }}
        >
          ⏱ {action.duration} minuto{action.duration > 1 ? 's' : ''}
        </div>
        <button
          onClick={() => setStarted(true)}
          className="btn-action w-full max-w-xs py-5 rounded-2xl text-white font-bold text-xl transition-all active:scale-95"
          style={{ backgroundColor: '#FF5A1F' }}
        >
          INICIAR AGORA
        </button>
        <button
          onClick={onComplete}
          className="mt-4 text-gray-600 text-sm underline"
        >
          Pular esta ação
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 max-w-lg mx-auto">
      <div className="text-6xl mb-6">{action.icon}</div>
      <h2 className="text-xl font-bold text-white text-center mb-8">{action.title}</h2>

      {/* Circular timer */}
      <div className="relative w-48 h-48 mb-8">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#1A1A1A" strokeWidth="8" />
          <circle
            cx="50" cy="50" r="45" fill="none"
            stroke="#FF5A1F" strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - pct / 100)}`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-white">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
          <span className="text-gray-500 text-xs mt-1">restante</span>
        </div>
      </div>

      <p className="text-gray-400 text-center text-sm mb-10">{action.desc}</p>

      <button
        onClick={() => { setDone(true) }}
        className="w-full max-w-xs py-4 rounded-2xl font-bold text-base transition-all active:scale-95"
        style={{ backgroundColor: '#1A1A1A', color: '#22C55E', border: '1px solid #22C55E' }}
      >
        Já terminei!
      </button>
    </div>
  )
}
