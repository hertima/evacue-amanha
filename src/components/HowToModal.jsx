export default function HowToModal({ how, onClose }) {
  if (!how) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-3xl px-5 pt-5 pb-10 slide-up"
        style={{ backgroundColor: '#111' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="flex justify-center mb-4">
          <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#333' }} />
        </div>

        <h3 className="text-white font-bold text-lg mb-4">{how.title}</h3>

        <div className="flex flex-col gap-2 mb-5">
          {how.steps.map((step, i) => (
            <div
              key={i}
              className="px-4 py-3 rounded-xl text-sm"
              style={{ backgroundColor: '#1A1A1A', color: '#ddd', lineHeight: 1.5 }}
            >
              {step}
            </div>
          ))}
        </div>

        {how.why && (
          <div
            className="flex gap-3 p-3 rounded-xl mb-5"
            style={{ backgroundColor: '#0B1A00', border: '1px solid #22C55E22' }}
          >
            <span className="text-green-500 text-sm flex-shrink-0">💡</span>
            <p className="text-gray-400 text-xs leading-relaxed">{how.why}</p>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-4 rounded-2xl font-bold text-base transition-all active:scale-95"
          style={{ backgroundColor: '#FF5A1F', color: '#fff' }}
        >
          Entendido!
        </button>
      </div>
    </div>
  )
}
