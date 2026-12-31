const card = document.getElementById("bingoCard");
const message = document.getElementById("message");

let numbers = [];
let openedList = Array(25).fill(0);
let bingoCells = [];
let bingocount = 0;
let messageTimer;
let isShowingBingo = false;

function createCard() {
    numbers = [];
    while (numbers.length < 25) {
        let number = Math.floor(Math.random() * 100) + 1;
        if (!numbers.includes(number)) {
            numbers.push(number);
        }
    }
    numbers[12] = "free";
    openedList[12] = 1;
    showCard();
}

function showCard() {
    card.innerHTML = "";
    for (let i = 0; i < 25; i++) {
        let cell = document.createElement("div");
        cell.className = "cell";
        cell.textContent = numbers[i];
        if (i === 12) {
            cell.classList.add("free");
        }
        if (openedList[i] === 1) {
            cell.classList.add("opened");
        }
        if (bingoCells.includes(i)) {
            cell.classList.add("bingo");
        }

        cell.addEventListener("click", function () {
            if (openedList[i] === 1) {
                return;
            }
            openedList[i] = 1;
            showCard();
            checkBingo(i);
        });

        cell.addEventListener("contextmenu", function (event) {
            event.preventDefault();
            if (openedList[i] === 0 || i === 12) {
                return;
            }
            let result = confirm("この穴を元に戻しますか？");
            if (result) {
                openedList[i] = 0;
                showCard();
                checkBingo(-1);
            }
        });
        card.appendChild(cell);
    }
}

function checkBingo(clickedIndex) {
    let count = 0;
    let newBingoCells = [];

    for (let i = 0; i < 5; i++) {
        let bingo = true;
        let line = [];
        for (let j = 0; j < 5; j++) {
            let idx = i * 5 + j;
            line.push(idx);
            if (openedList[idx] === 0) {
                bingo = false;
            }
        }
        if (bingo === true) {
            count += 1;
            if (line.includes(clickedIndex)) {
                newBingoCells.push(...line);
            }
        }
    }
    for (let i = 0; i < 5; i++) {
        let bingo = true;
        let line = [];
        for (let j = 0; j < 5; j++) {
            let idx = i + j * 5;
            line.push(idx);
            if (openedList[idx] === 0) {
                bingo = false;
            }
        }
        if (bingo === true) {
            count += 1;
            if (line.includes(clickedIndex)) {
                newBingoCells.push(...line);
            }
        }
    }
    let bingo_1 = true;
    let line_1 = [];
    for (let i = 0; i < 5; i++) {
        let idx = i * 6;
        line_1.push(idx);
        if (openedList[idx] === 0) {
            bingo_1 = false;
        }
    }
    if (bingo_1 === true) {
        count += 1;
        if (line_1.includes(clickedIndex)) {
            newBingoCells.push(...line_1);
        }
    }
    let bingo_2 = true;
    let line_2 = [];
    for (let i = 1; i < 6; i++) {
        let idx = i * 4;
        line_2.push(idx);
        if (openedList[idx] === 0) {
            bingo_2 = false;
        }
    }
    if (bingo_2 === true) {
        count += 1;
        if (line_2.includes(clickedIndex)) {
            newBingoCells.push(...line_2);
        }
    }
    if (count > bingocount) {
        showBingo(newBingoCells);
    }
    bingocount = count;
}

function showBingo(cells) {
    isShowingBingo = true;
    bingoCells = cells;
    showCard();
    message.textContent = "★ BINGO!! ★";
    message.classList.remove("show");
    void message.offsetWidth;
    message.classList.add("show");
    clearTimeout(messageTimer);
    messageTimer = setTimeout(clearBingo, 3000);
}

function clearBingo() {
    clearTimeout(messageTimer);
    isShowingBingo = false;
    message.textContent = "";
    message.classList.remove("show");
    bingoCells = [];
    showCard();
}

document.addEventListener("click", function (event) {
    if (isShowingBingo) {
        event.stopPropagation();
        clearBingo();
    }
}, true);

createCard();