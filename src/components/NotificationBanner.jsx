import { useState } from 'react'
import { requestNotificationPermission, scheduleDaily7hNotification } from '../hooks/useNotifications'

export default function NotificationBanner({ onEnable }) {
  const [hidden, setHidden] = useState(false)

  if (hidden || !('Notification' in window) || Notification.permission !== 'default') return null

  async function enable() {
    const ok = await requestNotificationPermission()
    if (ok) {
      scheduleDaily7hNotification()
      onEnable?.()
    }
    setHidden(true)
  }

  return (
    <div
      className="mx-4 mt-4 rounded-2xl p-4 flex items-center gap-3"
      style={{ backgroundColor: '#1A1A00', border: '1px solid #FACC15' }}
    >
      <span className="text-2xl">🔔</span>
      <div className="flex-1">
        <div className="text-yellow-400 text-sm font-bold">Ativar alarme às 7h</div>
        <div className="text-gray-500 text-xs">Receba o lembrete toda manhã</div>
      </div>
      <button
        onClick={enable}
        className="px-3 py-2 rounded-xl text-xs font-bold text-black transition-all active:scale-95"
        style={{ backgroundColor: '#FACC15' }}
      >
        Ativar
      </button>
      <button onClick={() => setHidden(true)} className="text-gray-700 text-sm ml-1">✕</button>
    </div>
  )
}
