import { useState } from 'react'
import { PROTOCOL_30, WEEKS } from '../data/protocol30'
import HowToModal from '../components/HowToModal'

function ScoreRing({ score }) {
  const r = 38
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - score / 100)
  const color = score >= 70 ? '#22C55E' : score >= 40 ? '#FACC15' : '#FF5A1F'
  const label = score >= 70 ? 'Ótimo' : score >= 40 ? 'Progresso' : 'Atenção'

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#1A1A1A" strokeWidth="10" />
          <circle
            cx="50" cy="50" r={r} fill="none"
            stroke={color} strokeWidth="10"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-white font-bold text-xl">{score}</span>
          <span className="text-gray-500 text-xs">pts</span>
        </div>
      </div>
      <div className="text-xs font-semibold mt-1" style={{ color }}>{label}</div>
    </div>
  )
}

export default function Maintenance({ streak = 0, weeklyScore = 0, dayInProtocol = 1, onHabitDone, onCheckin, onRelapse }) {
  const dayIndex = Math.min(dayInProtocol - 1, PROTOCOL_30.length - 1)
  const todayProtocol = PROTOCOL_30[dayIndex]
  const week = WEEKS[todayProtocol.week - 1]

  const [steps, setSteps] = useState(todayProtocol.steps.map(s => ({ ...s, done: false })))
  const [activeHow, setActiveHow] = useState(null)
  const doneCount = steps.filter(s => s.done).length
  const pct = Math.round((doneCount / steps.length) * 100)

  function toggle(i) {
    const next = steps.map((s, idx) => idx === i ? { ...s, done: !s.done } : s)
    setSteps(next)
    if (next.every(s => s.done)) onHabitDone?.()
  }

  const progressPct = Math.round(((dayInProtocol - 1) / 30) * 100)

  return (
    <div className="flex flex-col min-h-screen px-4 pt-8 pb-8 max-w-lg mx-auto">
      {activeHow && <HowToModal how={activeHow} onClose={() => setActiveHow(null)} />}
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-gray-500 text-xs uppercase tracking-widest">Protocolo 30 dias</div>
          <div className="text-white font-bold text-lg">
            Dia {dayInProtocol} <span className="text-gray-600 font-normal text-sm">de 30</span>
          </div>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-full font-bold text-sm"
          style={{ backgroundColor: '#1A1A00', color: '#FACC15' }}
        >
          🔥 {streak} dias
        </div>
      </div>

      {/* Progresso geral 30 dias */}
      <div className="mb-4">
        <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: '#1A1A1A' }}>
          <div
            className="h-1.5 rounded-full transition-all duration-700"
            style={{ width: `${progressPct}%`, backgroundColor: week.color }}
          />
        </div>
      </div>

      {/* Semana atual */}
      <div
        className="rounded-2xl px-4 py-3 mb-4 flex items-center gap-3"
        style={{ backgroundColor: '#1A1A1A', border: `1px solid ${week.color}22` }}
      >
        <span className="text-2xl">{week.icon}</span>
        <div>
          <div className="font-bold text-sm" style={{ color: week.color }}>
            Semana {week.week} — {week.theme}
          </div>
          <div className="text-gray-500 text-xs">{week.subtitle}</div>
        </div>
        <div className="ml-auto text-gray-600 text-xs">Sem. {week.week}/4</div>
      </div>

      {/* Score + foco do dia */}
      <div
        className="rounded-3xl p-4 mb-4 flex items-center gap-4"
        style={{ backgroundColor: '#1A1A1A', border: '1px solid #2A2A2A' }}
      >
        <ScoreRing score={weeklyScore} />
        <div className="flex-1">
          <div className="text-gray-500 text-xs uppercase tracking-widest mb-1">Foco de hoje</div>
          <div className="text-white font-bold text-base mb-1">{todayProtocol.focus}</div>
          <div
            className="text-xs px-2 py-1 rounded-full inline-block"
            style={{ backgroundColor: '#0B0B0B', color: '#FACC15' }}
          >
            {doneCount}/{steps.length} passos
          </div>
        </div>
      </div>

      {/* Passos do dia */}
      <div className="flex flex-col gap-2 mb-4">
        {steps.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden"
            style={{ border: `1px solid ${s.done ? '#22C55E' : '#222'}` }}
          >
            <button
              onClick={() => toggle(i)}
              className="flex items-center gap-3 p-4 w-full text-left transition-all active:scale-95"
              style={{ backgroundColor: s.done ? '#0A2A10' : '#111' }}
            >
              <span className="text-xl flex-shrink-0">{s.done ? '✅' : s.icon}</span>
              <div className="flex-1">
                <div className="text-sm font-medium" style={{ color: s.done ? '#22C55E' : '#fff' }}>
                  {s.title}
                </div>
                <div className="text-gray-600 text-xs">{s.time}</div>
              </div>
              <div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                style={{ borderColor: s.done ? '#22C55E' : '#333' }}
              >
                {s.done && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#22C55E' }} />}
              </div>
            </button>
            {s.how && (
              <button
                onClick={() => setActiveHow(s.how)}
                className="w-full py-2 text-xs font-medium transition-all active:scale-95 flex items-center justify-center gap-1"
                style={{ backgroundColor: '#0A0A0A', color: '#FF5A1F', borderTop: '1px solid #1A1A1A' }}
              >
                <span>❓</span> Como fazer isso?
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Dica do dia */}
      <div
        className="rounded-2xl p-3 mb-4 flex gap-3 items-start"
        style={{ backgroundColor: '#0B0B0B', border: '1px solid #2A2A2A' }}
      >
        <span className="text-base flex-shrink-0">💡</span>
        <p className="text-gray-500 text-xs leading-relaxed">{todayProtocol.tip}</p>
      </div>

      {/* Ações */}
      <button
        onClick={onCheckin}
        className="w-full py-4 rounded-2xl font-bold text-base transition-all active:scale-95 mb-3"
        style={{ backgroundColor: '#FF5A1F' }}
      >
        🚽 Evacuei hoje!
      </button>

      <button
        onClick={onRelapse}
        className="w-full py-3 rounded-2xl text-sm font-medium transition-all active:scale-95"
        style={{ backgroundColor: '#1A1A1A', color: '#FF3B30', border: '1px solid #2A1010' }}
      >
        ⚠️ Intestino travou novamente
      </button>

      <p className="text-gray-700 text-xs text-center mt-5">
        ⚠️ Consulte um médico se os sintomas persistirem.
      </p>
    </div>
  )
}
