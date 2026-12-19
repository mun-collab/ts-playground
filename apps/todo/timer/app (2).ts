// 第19週：タイマー/ストップウォッチアプリ - 設計と基本実装（開始コード）
// ここから一緒に実装していきます
const displayEl = document.getElementById("display") as HTMLDivElement;
const startBtn = document.getElementById("startBtn") as HTMLButtonElement;
const stopBtn = document.getElementById("stopBtn") as HTMLButtonElement;
const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;

const stopwatchModeBtn = document.getElementById("stopwatchMode") as HTMLButtonElement;
const timerModeBtn = document.getElementById("timerMode") as HTMLButtonElement;
const minutesInput = document.getElementById("minutes") as HTMLInputElement;
const secondsInput = document.getElementById("seconds") as HTMLInputElement;
const setTimerBtn = document.getElementById("setTimerBtn") as HTMLButtonElement;

let timerDuration: number = 0;
let remainingTime: number = 0;

let isRunning: boolean = false;
let elapsedTime: number = 0;
let intervalId: number | null = null;

let mode: Mode = "stopwatch";
type Mode = "stopwatch" | "timer";


function setTimer(): void {
    const minutes = parseInt(minutesInput.value);
    const seconds = parseInt(secondsInput.value);
    if (isNaN(minutes) || isNaN(seconds)) {
        alert("数値を入力してください");
        return;
    }
    if (minutes < 0 || seconds < 0) {
        alert("正の数を入力してください");
        return;
    }
    if (minutes === 0 && seconds === 0) {
        alert("0より大きい時間を設定してください");
        return;
    }
    timerDuration = minutes * 60 + seconds;
    remainingTime = timerDuration;
    updateDisplay();
}

function startTimer(): void {
    if (isRunning) return;
    isRunning = true;
    remainingTime = timerDuration; // 設定時間をコピー
    intervalId = setInterval(() => {
        remainingTime--;
        if (remainingTime <= 0) {
            // タイマー終了
            stop();
            playAlarm();
        }
        updateDisplay();
    }, 1000);
}

// 前週の start() を、モードに合わせて書き換える（入れ替える

function start(): void {
    if (isRunning) return;
    isRunning = true;
    intervalId = setInterval(() => {
        if (mode === "stopwatch") {
            elapsedTime++;
        } else {
            remainingTime--;
            if (remainingTime <= 0) {
                stop();
                remainingTime = 0;
                playAlarm();
            }
        }
        updateDisplay();
    }, 1000);
    updateButtons();
}

/*function start(): void {
    console.log("start called, isRunning:", isRunning);
    if (isRunning) return; // 既に動いている場合は何もしない
    isRunning = true;
    intervalId = setInterval(() => {
        elapsedTime++;
        updateDisplay();
    }, 1000);
        
    updateButtons();
}*/

function updateDisplay(): void {
    //displayEl.textContent = formatTime(elapsedTime);
    const time = mode === "stopwatch" ? elapsedTime : remainingTime;
    displayEl.textContent = formatTime(time);

    // 残り10秒以下で警告
    if (mode === "timer" && remainingTime <= 10 && remainingTime > 0) {
        displayEl.classList.add("warning");
    } else {
        displayEl.classList.remove("warning");
    }
}

function formatTime(seconds: number):string{
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    // padStart(2, "0")：2桁になるまで、左を "0" で埋める
    return [hours, minutes, secs]
        .map(n => String(n).padStart(2, "0"))
        .join(":");
}
/**
 * 数値を2桁の文字列に変換する関数
 * @param num 
 * @returns 
 */
function padZone(num:number): string{
    return num < 10 ? '0${num}' : '&{num}' 
}

interface TimerState {
    isRunning: boolean;      // 動作中かどうか
    elapsedTime: number;     // 経過時間（秒）
    intervalId: number | null; // setIntervalのID
    }


/*function reset(): void {
    console.log("reset called");
    // まず停止
    stop();
    // 時間を0に戻す
    elapsedTime = 0;
    updateDisplay();
    updateButtons();
}*/

// 前週の reset() も、書き換える（入れ替える）
function reset(): void {
    stop();
    if (mode === "stopwatch") {
        elapsedTime = 0;
        laps = [];
        lapCounter = 1;
        renderLaps();
        saveLaps();
    } else {
        remainingTime = timerDuration;
    }
    updateDisplay();
    updateButtons();
}
function playAlarm(): void {
    alert("  時間です！");
}

/*function updateButtons(): void {
    if (isRunning) {
        startBtn.disabled = true;
        stopBtn.disabled = false;
        resetBtn.disabled = true;
    } else {
        startBtn.disabled = false;
        stopBtn.disabled = true;
        resetBtn.disabled = elapsedTime === 0;
    }
}
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);
updateButtons();*/

// updateButtons() と stop() も、書き換える（入れ替える）
function updateButtons(): void {
    if (isRunning) {
        startBtn.disabled = true;
        stopBtn.disabled = false;
        resetBtn.disabled = true;
        lapBtn.disabled = false; //タイマー設定ボタン無効
        setTimerBtn.disabled = true;
    } else {
        startBtn.disabled = false;
        stopBtn.disabled = true;
        resetBtn.disabled = (mode === "stopwatch" ? elapsedTime === 0 && laps.length === 0 : remainingTime === 0);
        lapBtn.disabled = true; //タイマー設定ボタン有効
        setTimerBtn.disabled = false;
    }   
}

/*function stop(): void {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
}*/

/*function stop(): void {
    console.log("stop called, isRunning:", isRunning);
    // 動いていない場合は何もしない
    if (!isRunning) return;
    isRunning = false;
    // タイマーを停止
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
        console.log("timer stopped");
    }
    updateButtons();
}*/

function stop(): void {
    if (!isRunning) return;
    isRunning = false;
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
    updateButtons();
}

/*function updateUI(): void{
    if (mode === "stopwatch"){
        document.getElementById("timeSetteings")!.style.display = "none";
        // ストップウォッチUI：時間設定を隠す
        //stopwatchModeBtn.classList.add("active");
        //timerModeBtn.classList.remove("active");
    }else{
        document.getElementById("timerSettings")!.style.display = "block";
        // タイマーUI：時間設定を表示
        //stopwatchModeBtn.classList.remove("active");
        //timerModeBtn.classList.add("active");
    }
    updateDisplay();
    updateButtons();
}*/

function updateUI(): void {
    if (mode === "stopwatch") {
        document.getElementById("timerSettings")!.style.display = "none";
        document.getElementById("laps")!.style.display = "block";
        stopwatchModeBtn.classList.add("active");
        timerModeBtn.classList.remove("active");
    } else {
        document.getElementById("timerSettings")!.style.display = "block";
        document.getElementById("laps")!.style.display = "none";
        stopwatchModeBtn.classList.remove("active");
        timerModeBtn.classList.add("active");
    }
    updateDisplay();
    updateButtons();
}

function switchMode (newMode: Mode): void {
    if (isRunning){
        alert("停止してからモードを切り替えてください");
        return;
    }

    mode = newMode;
    reset();
    updateUI();
}

stopwatchModeBtn.addEventListener("click", () => switchMode("stopwatch"));
timerModeBtn.addEventListener("click", () => switchMode("timer"));
setTimerBtn.addEventListener("click", setTimer);

const lapBtn = document.getElementById("lapBtn") as HTMLButtonElement;
const lapList = document.getElementById("lapList") as HTMLUListElement;


interface Lap {
    id: number;
    time: number;
    lapTime: number;
}
let laps: Lap[] = [];
let lapCounter: number = 1;

function recordLap(): void {
    if (!isRunning || mode !== "stopwatch") return;
    const lapTime = laps.length === 0        ? elapsedTime
        : elapsedTime - laps[laps.length - 1].time;
    const lap: Lap = {
        id: lapCounter++,
        time: elapsedTime,
        lapTime: lapTime
    };
    laps.push(lap);
    saveLaps();
    renderLaps();
}
lapBtn.addEventListener("click", recordLap);

function renderLaps(): void {
    lapList.innerHTML = "";
    if (laps.length === 0) {
        const li = document.createElement("li");
        li.textContent = "ラップタイムなし";
        li.className = "empty";
        lapList.appendChild(li);
        return;
    }
    laps.forEach(lap => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="lap-id">Lap ${lap.id}</span>
            <span class="lap-time">${formatTime(lap.lapTime)}</span>
            <span class="total-time">(合計: ${formatTime(lap.time)})</span>
        `;
        lapList.appendChild(li);
    });
}

function saveLaps(): void {
    localStorage.setItem("laps", JSON.stringify(laps));
}function loadLaps(): void {
    const saved = localStorage.getItem("laps");
    if (saved) {
        laps = JSON.parse(saved);
        if (laps.length > 0) {
            lapCounter = Math.max(...laps.map(l => l.id)) + 1;
        }
    }
    renderLaps(); // 保存されたラップがなくても描画する（「ラップタイムなし」を出す）
}

loadLaps();
updateUI();
