export async function requestNotificationPermission() {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export function scheduleDaily7hNotification() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return

  const now = new Date()
  const next7h = new Date()
  next7h.setHours(7, 0, 0, 0)
  if (next7h <= now) next7h.setDate(next7h.getDate() + 1)

  const msUntil7h = next7h - now

  setTimeout(() => {
    new Notification('⏰ Evacue Amanhã às 7h', {
      body: 'Bom dia! Hora de ativar seu intestino. Beba água morna agora! 💧',
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      tag: 'daily-7h',
    })
    scheduleDaily7hNotification()
  }, msUntil7h)
}

export function sendImmediateNotification(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  new Notification(title, { body, tag: 'action-reminder' })
}
