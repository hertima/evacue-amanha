export default function CheckIn({ onYes, onNo }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 max-w-lg mx-auto fade-in">
      <div className="text-7xl mb-6">🚽</div>
      <h2 className="text-3xl font-bold text-white text-center mb-3">
        Você evacuou?
      </h2>
      <p className="text-gray-400 text-center mb-12">
        Seja honesto — isso ajusta seu protocolo
      </p>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button
          onClick={onYes}
          className="w-full py-5 rounded-2xl text-white font-bold text-xl transition-all active:scale-95"
          style={{ backgroundColor: '#22C55E' }}
        >
          ✅ SIM! Funcionou!
        </button>
        <button
          onClick={onNo}
          className="w-full py-5 rounded-2xl font-bold text-xl transition-all active:scale-95"
          style={{ backgroundColor: '#1A1A1A', color: '#FF5A1F', border: '1px solid #FF5A1F' }}
        >
          ❌ Ainda não
        </button>
      </div>
    </div>
  )
}
