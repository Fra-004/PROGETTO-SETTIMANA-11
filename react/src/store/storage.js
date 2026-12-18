const KEY = 'spotify-redux-state'

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : undefined
  } catch {
    return undefined
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // in caso il localstorage non sai disponibile oppure non funzioni l'app continua a funzionare
  }
}
