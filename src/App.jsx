import { useState, useEffect } from 'react'
import Onboarding from './screens/Onboarding'
import Dashboard from './screens/Dashboard'
import ActionScreen from './screens/ActionScreen'
import CheckIn from './screens/CheckIn'
import Success from './screens/Success'
import Maintenance from './screens/Maintenance'
import NotificationBanner from './components/NotificationBanner'
import { PROTOCOL } from './data/protocol'
import { scheduleDaily7hNotification } from './hooks/useNotifications'

const INITIAL_STATE = {
  day: 1,
  actionIndex: 0,
  progress: 0,
  evacuated: false,
  streak: 0,
  lastEvacuated: null,
  weeklyScore: 0,
  dayInProtocol: 1,
}

function load() {
  try {
    const s = localStorage.getItem('evacue_state')
    return s ? JSON.parse(s) : null
  } catch { return null }
}

function save(s) {
  localStorage.setItem('evacue_state', JSON.stringify(s))
}

function updateStreak(state) {
  const today = new Date().toDateString()
  if (state.lastEvacuated === today) return state

  const yesterday = new Date(Date.now() - 86400000).toDateString()
  const isConsecutive = state.lastEvacuated === yesterday
  const newStreak = isConsecutive ? state.streak + 1 : 1
  const newScore = Math.min(state.weeklyScore + 15, 100)

  return { ...state, streak: newStreak, lastEvacuated: today, weeklyScore: newScore }
}

export default function App() {
  const [screen, setScreen] = useState('onboarding')
  const [appState, setAppState] = useState(INITIAL_STATE)
  const [activeAction, setActiveAction] = useState(null)
  const [notifEnabled, setNotifEnabled] = useState(false)

  useEffect(() => {
    const saved = load()
    if (saved) {
      setAppState(saved.state || INITIAL_STATE)
      setScreen(saved.screen || 'dashboard')
    }
    if ('Notification' in window && Notification.permission === 'granted') {
      scheduleDaily7hNotification()
      setNotifEnabled(true)
    }
  }, [])

  function persist(state, scr) {
    setAppState(state)
    save({ state, screen: scr })
    setScreen(scr)
  }

  function handleOnboardingComplete() {
    persist(INITIAL_STATE, 'dashboard')
  }

  function handleStartAction() {
    const actions = appState.day === 1 ? PROTOCOL.day1 : PROTOCOL.day2
    setActiveAction(actions[appState.actionIndex] || actions[actions.length - 1])
    setScreen('action')
  }

  function handleActionComplete() {
    const actions = appState.day === 1 ? PROTOCOL.day1 : PROTOCOL.day2
    const nextIndex = appState.actionIndex + 1
    const isLastOfDay1 = appState.day === 1 && nextIndex >= actions.length
    const newProgress = Math.min(appState.progress + Math.round(100 / (PROTOCOL.day1.length + PROTOCOL.day2.length)), 99)

    const newState = {
      ...appState,
      day: isLastOfDay1 ? 2 : appState.day,
      actionIndex: isLastOfDay1 ? 0 : Math.min(nextIndex, actions.length - 1),
      progress: newProgress,
    }
    persist(newState, 'dashboard')
  }

  function handleCheckinYes() {
    const updated = updateStreak(appState)
    const nextDay = Math.min((appState.dayInProtocol || 1) + 1, 30)
    const final = {
      ...updated,
      evacuated: true,
      progress: 100,
      weeklyScore: Math.min(updated.weeklyScore + 20, 100),
      dayInProtocol: nextDay,
    }
    persist(final, appState.progress >= 80 ? 'maintenance' : 'success')
  }

  function handleCheckinNo() {
    const newState = {
      ...appState,
      day: 2,
      actionIndex: Math.min(appState.actionIndex + 1, PROTOCOL.day2.length - 1),
      progress: Math.min(appState.progress + 10, 90),
    }
    persist(newState, 'dashboard')
  }

  function handleRelapse() {
    const newState = {
      ...appState,
      evacuated: false,
      progress: 0,
      day: 1,
      actionIndex: 0,
      weeklyScore: Math.max(appState.weeklyScore - 10, 0),
    }
    persist(newState, 'dashboard')
  }

  function handleRestart() {
    localStorage.removeItem('evacue_state')
    setAppState(INITIAL_STATE)
    setScreen('onboarding')
  }

  function handleNotifEnabled() {
    setNotifEnabled(true)
    scheduleDaily7hNotification()
  }

  const showBanner = screen !== 'onboarding' && !notifEnabled

  return (
    <div style={{ backgroundColor: '#0B0B0B', minHeight: '100svh' }}>
      <div className="mx-auto" style={{ maxWidth: 480 }}>
        {showBanner && <NotificationBanner onEnable={handleNotifEnabled} />}

        {screen === 'onboarding' && (
          <Onboarding onComplete={handleOnboardingComplete} />
        )}
        {screen === 'dashboard' && (
          <Dashboard
            state={appState}
            onStartAction={handleStartAction}
            onCheckin={() => setScreen('checkin')}
          />
        )}
        {screen === 'action' && activeAction && (
          <ActionScreen action={activeAction} onComplete={handleActionComplete} />
        )}
        {screen === 'checkin' && (
          <CheckIn onYes={handleCheckinYes} onNo={handleCheckinNo} />
        )}
        {screen === 'success' && (
          <Success streak={appState.streak} onRestart={handleRestart} onMaintenance={() => persist(appState, 'maintenance')} />
        )}
        {screen === 'maintenance' && (
          <Maintenance
            streak={appState.streak}
            weeklyScore={appState.weeklyScore}
            dayInProtocol={appState.dayInProtocol || 1}
            onHabitDone={() => {
              const u = updateStreak(appState)
              persist({ ...u, weeklyScore: Math.min(u.weeklyScore + 10, 100) }, 'maintenance')
            }}
            onCheckin={() => setScreen('checkin')}
            onRelapse={handleRelapse}
          />
        )}
      </div>
    </div>
  )
}
