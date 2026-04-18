import { useState } from 'react'

const STEPS = [
  {
    q: 'Quando foi sua última evacuação?',
    options: ['Hoje', 'Ontem', '2-3 dias atrás', 'Mais de 3 dias'],
  },
  {
    q: 'Como está seu intestino hoje?',
    options: ['Travado, sem vontade', 'Vontade mas não sai', 'Dor ou desconforto', 'Irregular'],
  },
  {
    q: 'Quanto você bebe de água por dia?',
    options: ['Menos de 1L', '1-1,5L', '1,5-2L', 'Mais de 2L'],
  },
]

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [done, setDone] = useState(false)

  function select(opt) {
    const next = [...answers, opt]
    setAnswers(next)
    if (step < STEPS.length - 1) {
      setStep(step + 1)
    } else {
      setDone(true)
      setTimeout(() => onComplete(next), 1800)
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 fade-in">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-2xl font-bold text-white text-center leading-tight">
          Seu plano para evacuar<br />
          <span className="text-action">amanhã às 7h</span><br />
          está pronto.
        </h1>
        <p className="text-gray-400 mt-4 text-center">Iniciando protocolo...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen px-6 pt-16 pb-8 max-w-lg mx-auto slide-up">
      {/* Progress */}
      <div className="flex gap-2 mb-10">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition-all duration-300"
            style={{ backgroundColor: i <= step ? '#FF5A1F' : '#2A2A2A' }}
          />
        ))}
      </div>

      <div className="text-sm text-gray-500 mb-3">Pergunta {step + 1} de {STEPS.length}</div>
      <h2 className="text-2xl font-bold text-white mb-8 leading-tight">
        {STEPS[step].q}
      </h2>

      <div className="flex flex-col gap-3">
        {STEPS[step].options.map((opt) => (
          <button
            key={opt}
            onClick={() => select(opt)}
            className="w-full py-4 px-5 rounded-2xl text-left text-white font-medium text-base transition-all duration-150 active:scale-95"
            style={{ backgroundColor: '#1A1A1A', border: '1px solid #2A2A2A' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#FF5A1F'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#2A2A2A'}
          >
            {opt}
          </button>
        ))}
      </div>

      <p className="text-gray-600 text-xs text-center mt-auto pt-8">
        Não armazenamos dados de saúde. Apenas personalizamos seu protocolo.
      </p>
    </div>
  )
}
