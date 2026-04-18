export default function Success({ streak = 0, onRestart, onMaintenance }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center fade-in">
      <div className="text-8xl mb-4">🎉</div>
      <h1 className="text-3xl font-bold text-white mb-2 leading-tight">
        Parabéns!<br />
        <span style={{ color: '#22C55E' }}>Protocolo concluído!</span>
      </h1>

      {streak > 0 && (
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-full mb-4"
          style={{ backgroundColor: '#1A1A00', color: '#FACC15' }}
        >
          🔥 <span className="font-bold">{streak} dias seguidos</span>
        </div>
      )}

      <p className="text-gray-400 mb-8 text-base">Seu intestino está funcionando.</p>

      <button
        onClick={onMaintenance}
        className="w-full max-w-xs py-4 rounded-2xl text-white font-bold text-lg transition-all active:scale-95 mb-4"
        style={{ backgroundColor: '#FF5A1F' }}
      >
        🔁 Iniciar protocolo 30 dias
      </button>

      <div
        className="w-full max-w-xs rounded-3xl p-4 mb-6 text-left"
        style={{ backgroundColor: '#0A2A10', border: '1px solid #22C55E' }}
      >
        <div className="text-xs text-green-500 uppercase tracking-widest mb-3">Manutenção diária</div>
        {[
          { icon: '💧', text: 'Beber 2L de água' },
          { icon: '🚶', text: 'Caminhar 20 min pela manhã' },
          { icon: '🥦', text: 'Fibras em todas as refeições' },
          { icon: '🚽', text: 'Não ignorar a vontade' },
          { icon: '😌', text: 'Reduzir estresse' },
        ].map(({ icon, text }) => (
          <div key={text} className="flex items-center gap-3 py-1">
            <span>{icon}</span>
            <span className="text-gray-300 text-sm">{text}</span>
          </div>
        ))}
      </div>

      <button onClick={onRestart} className="text-gray-600 text-sm underline">
        Reiniciar protocolo
      </button>

      <p className="text-gray-700 text-xs mt-4 max-w-xs">
        ⚠️ Se o problema persiste há mais de 7 dias, consulte um médico.
      </p>
    </div>
  )
}
