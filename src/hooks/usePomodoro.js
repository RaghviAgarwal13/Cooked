import { useState, useEffect, useRef } from 'react'
import useLocalStorage from './useLocalStorage'

const BREAK_MIN = 5

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = 880
    gain.gain.value = 0.1
    osc.start()
    osc.stop(ctx.currentTime + 0.4)
  } catch {
    // audio can be blocked by the browser, the timer still works
  }
}

export default function usePomodoro() {
  const [focusMin, setFocusMin] = useLocalStorage('focusMin', 25)
  const [sessions, setSessions] = useLocalStorage('sessions', 0)
  const [mode, setMode] = useState('focus') // 'focus' or 'break'
  const [secondsLeft, setSecondsLeft] = useState(focusMin * 60)
  const [running, setRunning] = useState(false)
  const endAt = useRef(null) // the clock time when the timer should hit zero

  const total = (mode === 'focus' ? focusMin : BREAK_MIN) * 60

  // tick: work out the time left from the end time, so it stays accurate
  // even if the browser slows down timers in a background tab
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setSecondsLeft(Math.max(0, Math.round((endAt.current - Date.now()) / 1000)))
    }, 250)
    return () => clearInterval(id)
  }, [running])

  // when a session ends: count it, switch mode, stop, beep
  useEffect(() => {
    if (!running || secondsLeft > 0) return
    if (mode === 'focus') setSessions((s) => s + 1)
    const next = mode === 'focus' ? 'break' : 'focus'
    setMode(next)
    setSecondsLeft((next === 'focus' ? focusMin : BREAK_MIN) * 60)
    setRunning(false)
    beep()
  }, [running, secondsLeft, mode, focusMin, setSessions])

  // show the time in the browser tab
  useEffect(() => {
    const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
    const s = String(secondsLeft % 60).padStart(2, '0')
    document.title = running ? `${m}:${s} ${mode === 'focus' ? 'Focus' : 'Break'} | Cooked` : 'Cooked'
  }, [running, secondsLeft, mode])

  const start = () => {
    endAt.current = Date.now() + secondsLeft * 1000
    setRunning(true)
  }
  const pause = () => setRunning(false)
  const reset = () => {
    setRunning(false)
    setSecondsLeft(total)
  }
  const switchMode = (m) => {
    setRunning(false)
    setMode(m)
    setSecondsLeft((m === 'focus' ? focusMin : BREAK_MIN) * 60)
  }
  const changeFocus = (min) => {
    setFocusMin(min)
    setRunning(false)
    setMode('focus')
    setSecondsLeft(min * 60)
  }
  // used by the "Start focusing" button in the Game Plan
  const startFocus = (min) => {
    setFocusMin(min)
    setMode('focus')
    setSecondsLeft(min * 60)
    endAt.current = Date.now() + min * 60000
    setRunning(true)
  }
  const resetSessions = () => setSessions(0)

  return {
    mode, secondsLeft, running, total, focusMin, sessions,
    start, pause, reset, switchMode, changeFocus, startFocus, resetSessions,
  }
}