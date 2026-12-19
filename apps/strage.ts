// 第16週：Todoアプリ - 設計と基本機能（開始コード）
// 第14週で作った storage.ts（save / load）を使います。ここから一緒に実装していきます

import { save, load } from "./localStrage.ts";

// Todoの型定義
interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: string
}

// 状態 + 初期値
let todos: Todo[] = []
let nextId = 1

// DOM要素
const todoInput = document.getElementById("todoInput") as HTMLInputElement
const addBtn = document.getElementById("addBtn") as HTMLButtonElement
const todoList = document.getElementById("todoList") as HTMLUListElement
const remainingEl = document.getElementById("remaining") as HTMLSpanElement

// 関数
function addTodo(): void {
  // 入力値を取得
  const text = todoInput.value.trim()
  // もしも空文字であれば、処理を終了させる（内容のないTodoを追加する必要がないから）
  if (text === "") {
    return
  }

  // 新しいTodoを作成する
  const newTodo: Todo = {
    id: nextId++,
    text,
    completed: false,
    createdAt: new Date().toISOString()
  }

  // Todo をローカルの状態に追加
  todos.push(newTodo)
  // ローカルの状態を localStorage（永続層）に保存
  save("todos", todos)
  // 入力欄をリセット
  todoInput.value = ""
  // 再描画
  render()
}

addBtn.addEventListener("click", addTodo)
todoInput.addEventListener("keypress", (e: KeyboardEvent) => {
  if (e.key === "Enter") {
    addTodo()
  }
})

function render(): void {
  // Todoリストをクリア
  todoList.innerHTML = ""

  if (todos.length === 0) {
    const emptyLi = document.createElement("li")
    emptyLi.className = "empty-message"
    emptyLi.textContent = "Todoがありません"
    todoList.appendChild(emptyLi)

    // 「残り: x件」の表示を更新する
    updateRemaining()

    return
  }

  // 各Todoを表示
  todos.forEach(todo => {
    // li 要素を作成（最終的に todoList に追加したいもの）
    const li = document.createElement("li")
    li.className = "todo-item"
    // もしも、既に Todo が完了済であれば、 "completed" クラスを追加する
    if (todo.completed) {
      li.classList.add("completed")
    }

    // TodoList に追加するアイテム要素を構成する - チェックボックス
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.checked = todo.completed
    checkbox.dataset.id = String(todo.id)

    // TodoList に追加するアイテム要素を構成する - テキスト
    const span = document.createElement("span")
    span.textContent = todo.text

    // TodoList に追加するアイテム要素を構成する - 削除ボタン
    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "削除"
    deleteBtn.className = "delete-btn"
    deleteBtn.dataset.id = String(todo.id)

    // li 要素に、作成したチェックボックス、テキスト、削除ボタンを追加してから、todoList に追加する
    li.appendChild(checkbox)
    li.appendChild(span)
    li.appendChild(deleteBtn)

    todoList.appendChild(li)
  })

  updateRemaining()
}

/**
 * 残りの未完了Todo件数を更新する
 */
function updateRemaining(): void {
  const remaining = todos.filter(t => !t.completed).length
  remainingEl.textContent = `残り: ${remaining}件`
}

function init(): void {
  const saved = load<Todo[]>("todos")

  if (saved !== null) {
    todos = saved

    if (todos.length > 0) {
      nextId = Math.max(...todos.map(t => t.id)) + 1
    }
  }

  render()
}

init()