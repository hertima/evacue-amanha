import { useMemo } from 'react'
import { PROTOCOL } from '../data/protocol'

const STATUS = {
  locked: { label: 'Travado', color: '#FF3B30', bg: '#2A1010' },
  activating: { label: 'Em ativação', color: '#FACC15', bg: '#2A2200' },
  working: { label: 'Funcionando', color: '#22C55E', bg: '#0A2A10' },
}

export default function Dashboard({ state, onStartAction, onCheckin }) {
  const { day, actionIndex, progress, evacuated } = state

  const actions = day === 1 ? PROTOCOL.day1 : PROTOCOL.day2
  const currentAction = actions[actionIndex] || actions[actions.length - 1]

  const status = progress < 30 ? 'locked' : progress < 70 ? 'activating' : 'working'
  const s = STATUS[status]

  const completedCount = actionIndex
  const totalActions = actions.length

  return (
    <div className="flex flex-col min-h-screen px-4 pt-10 pb-8 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-gray-500 text-xs uppercase tracking-widest">Protocolo</div>
          <div className="text-white font-bold text-lg">Dia {day} de 2</div>
        </div>
        <div
          className="px-3 py-1 rounded-full text-sm font-semibold"
          style={{ color: s.color, backgroundColor: s.bg }}
        >
          {s.label}
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Progresso</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-3 rounded-full" style={{ backgroundColor: '#1A1A1A' }}>
          <div
            className="h-3 rounded-full transition-all duration-700"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #FACC15, #FF5A1F)',
            }}
          />
        </div>
        <div className="text-xs text-gray-600 mt-1">{completedCount} de {totalActions} ações concluídas</div>
      </div>

      {/* Next Action Card */}
      <div
        className="rounded-3xl p-5 mb-4 slide-up"
        style={{ backgroundColor: '#1A1A1A', border: '1px solid #2A2A2A' }}
      >
        <div className="text-xs text-gray-500 uppercase tracking-widest mb-3">Próxima ação</div>
        <div className="text-4xl mb-3">{currentAction.icon}</div>
        <div className="text-white text-xl font-bold leading-tight mb-2">{currentAction.title}</div>
        <div className="text-gray-400 text-sm mb-5">{currentAction.desc}</div>
        <div className="flex items-center gap-2 text-xs text-gray-600 mb-5">
          <span>⏱</span>
          <span>{currentAction.duration} min</span>
        </div>

        <button
          onClick={onStartAction}
          className="btn-action w-full py-4 rounded-2xl text-white font-bold text-lg transition-all active:scale-95"
          style={{ backgroundColor: '#FF5A1F' }}
        >
          FAZER AGORA
        </button>
      </div>

      {/* Check-in */}
      {progress >= 40 && !evacuated && (
        <button
          onClick={onCheckin}
          className="w-full py-4 rounded-2xl text-white font-semibold text-base transition-all active:scale-95 mb-4"
          style={{ backgroundColor: '#0A2A10', border: '1px solid #22C55E', color: '#22C55E' }}
        >
          ✓ Eu já evacuei!
        </button>
      )}

      {/* Day actions list */}
      <div className="mt-2">
        <div className="text-xs text-gray-600 uppercase tracking-widest mb-3">Sequência do dia</div>
        <div className="flex flex-col gap-2">
          {actions.map((a, i) => (
            <div
              key={a.id}
              className="flex items-center gap-3 py-2 px-3 rounded-xl"
              style={{
                backgroundColor: i < actionIndex ? '#0A2A10' : i === actionIndex ? '#1F1500' : '#111',
                opacity: i > actionIndex ? 0.4 : 1,
              }}
            >
              <span className="text-lg">{i < actionIndex ? '✅' : a.icon}</span>
              <span
                className="text-sm font-medium"
                style={{ color: i < actionIndex ? '#22C55E' : i === actionIndex ? '#FF5A1F' : '#888' }}
              >
                {a.title}
              </span>
              <span className="ml-auto text-xs text-gray-700">{a.time}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-gray-700 text-xs text-center mt-8">
        ⚠️ Este app não substitui orientação médica.
      </p>
    </div>
  )
}
