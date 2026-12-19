import { save, load } from './localStrage.ts'

interface User {
  name: string
  age: number
}

// 保存
save<User>("user", { name: "太郎", age: 20 })

// 読み込み
const user = load<User>("user")

if (user !== null) {
  console.log(user.name)
}

// ---------------------------

// 状態
let count: number = 0;
const countDisplay = document.getElementById("count") as HTMLSpanElement;

function updateDisplay(): void {
    countDisplay.textContent = String(count);
}

// 状態の更新
function increment(): void {
    count++;
    updateDisplay();  // UIを更新
}

document.getElementById("btn")?.addEventListener("click", increment);
updateDisplay();