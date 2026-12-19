import { load, save } from "./localStrage.ts"

interface AppState {
  count: number
}

// 初期化: localStrage から読み込む
function initState(): AppState {
  const saved = load<AppState>("appState")
  if (saved !== null) {
    return saved
  }

  return { count: 0 }
}

let state = initState()

function updateState(newState: AppState): void {
  state = newState
  save("appState", state);
  // updateDisplay()
}