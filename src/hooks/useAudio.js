import { useCallback, useEffect, useState } from 'react'

/**
 * Module-level singleton audio store so Opening and Hero Music Player
 * always control the exact same HTMLAudioElement instance.
 * Handles missing audio files and play() rejections gracefully.
 */
const store = {
  audio: null,
  src: '',
  isPlaying: false,
  isAvailable: true,
  hasFailed: false,
  currentTime: 0,
  duration: 0,
  listeners: new Set(),
}

function getSnapshot() {
  return {
    isPlaying: store.isPlaying,
    isAvailable: store.isAvailable,
    currentTime: store.currentTime,
    duration: store.duration,
    progress: store.duration > 0 ? Math.min(1, store.currentTime / store.duration) : 0,
  }
}

function notify() {
  const snapshot = getSnapshot()
  store.listeners.forEach((listener) => listener(snapshot))
}

function ensureAudio(src) {
  if (!src) {
    store.isAvailable = false
    store.isPlaying = false
    notify()
    return null
  }

  if (store.audio && store.src === src) {
    if (store.hasFailed) return null
    return store.audio
  }

  if (store.audio) {
    store.audio.pause()
    store.audio.src = ''
  }

  const audio = new Audio()
  audio.preload = 'none'
  audio.loop = true
  audio.src = src

  audio.addEventListener('timeupdate', () => {
    store.currentTime = audio.currentTime || 0
    notify()
  })

  audio.addEventListener('loadedmetadata', () => {
    store.duration = Number.isFinite(audio.duration) ? audio.duration : 0
    store.isAvailable = true
    store.hasFailed = false
    notify()
  })

  audio.addEventListener('ended', () => {
    store.isPlaying = false
    notify()
  })

  audio.addEventListener('error', () => {
    store.isAvailable = false
    store.hasFailed = true
    store.isPlaying = false
    notify()
  })

  store.audio = audio
  store.src = src
  store.hasFailed = false
  store.isAvailable = true
  return audio
}

async function playAudio(src) {
  const audio = ensureAudio(src)
  if (!audio) return false

  try {
    await audio.play()
    store.isPlaying = true
    store.isAvailable = true
    notify()
    return true
  } catch (err) {
    store.isPlaying = false
    if (err && err.name !== 'NotAllowedError' && err.name !== 'AbortError') {
      store.isAvailable = false
      store.hasFailed = true
    }
    notify()
    return false
  }
}

function pauseAudio() {
  if (!store.audio) return
  store.audio.pause()
  store.isPlaying = false
  notify()
}

function seekAudio(nextTime) {
  const audio = store.audio
  if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return
  const clamped = Math.max(0, Math.min(nextTime, audio.duration))
  audio.currentTime = clamped
  store.currentTime = clamped
  notify()
}

export function useAudio(src) {
  const [state, setState] = useState(() => ({
    ...getSnapshot(),
    isAvailable: Boolean(src) && !store.hasFailed,
  }))

  useEffect(() => {
    const listener = (snapshot) => setState(snapshot)
    store.listeners.add(listener)
    setState({
      ...getSnapshot(),
      isAvailable: Boolean(src) && !store.hasFailed,
    })
    return () => {
      store.listeners.delete(listener)
    }
  }, [src])

  const play = useCallback(() => playAudio(src), [src])
  const pause = useCallback(() => pauseAudio(), [])
  const toggle = useCallback(() => {
    if (store.isPlaying) {
      pauseAudio()
    } else {
      void playAudio(src)
    }
  }, [src])
  const seek = useCallback((nextTime) => seekAudio(nextTime), [])

  return {
    ...state,
    play,
    pause,
    toggle,
    seek,
  }
}
