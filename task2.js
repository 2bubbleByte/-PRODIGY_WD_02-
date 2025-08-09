let startTime, updatedTime, difference = 0;
let timerInterval;
let isRunning = false;
const display = document.getElementById("display");
const lapsContainer = document.getElementById("laps");

document.getElementById("startBtn").addEventListener("click", () => {
    if (!isRunning) {
        startTime = new Date().getTime() - difference;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
    }
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    if (isRunning) {
        clearInterval(timerInterval);
        difference = new Date().getTime() - startTime;
        isRunning = false;
    }
});

document.getElementById("resetBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    isRunning = false;
    difference = 0;
    display.textContent = "00:00:00";
    lapsContainer.innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {
    if (isRunning) {
        const li = document.createElement("li");
        li.textContent = display.textContent;
        lapsContainer.appendChild(li);
    }
});

function updateDisplay() {
    updatedTime = new Date().getTime() - startTime;
    let milliseconds = parseInt((updatedTime % 1000) / 10);
    let seconds = parseInt((updatedTime / 1000) % 60);
    let minutes = parseInt((updatedTime / (1000 * 60)) % 60);

    milliseconds = milliseconds < 10 ? "0" + milliseconds : milliseconds;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    minutes = minutes < 10 ? "0" + minutes : minutes;

    display.textContent = `${minutes}:${seconds}:${milliseconds}`;
}
