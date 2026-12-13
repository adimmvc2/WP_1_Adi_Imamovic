
function initBingo() {
    const board = document.getElementById("bingo-board");
    const drawnNumber = document.getElementById("drawn-number");
    const drawButton = document.getElementById("draw-number");
    const newGameButton = document.getElementById("new-game");
    const status = document.getElementById("bingo-status");
    const counter = document.getElementById("bingo-counter");
    const history = document.getElementById("bingo-history");

    let card = [];
    let drawnNumbers = [];
    let markedCells = [];
    let gameOver = false;

    // Generisanje nasumicnih brojeva

    function generateNumbers(min, max, count) {
        const numbers = [];

        while (numbers.length < count) {
            const number = Math.floor(
                Math.random() * (max - min + 1)
            ) + min;

            if (!numbers.includes(number)) {
                numbers.push(number);
            }
        }

        return numbers;
    }

    // Generisanje Bingo kartice

    function generateCard() {
        const columns = [];

        for (let col = 0; col < 5; col++) {
            columns.push(
                generateNumbers(col * 15 + 1, col * 15 + 15, 5)
            );
        }

        card = [];

        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 5; col++) {
                card.push(columns[col][row]);
            }
        }

        card[12] = "FREE";
    }

    // Prikaz kartice

function renderBoard() {
    board.innerHTML = "";

    card.forEach(function (number, index) {
        const cell = document.createElement("button");

        cell.classList.add("bingo-cell");
        cell.textContent = number;

        cell.disabled = true;

        if (markedCells.includes(index)) {
            cell.classList.add("marked");
        }

        cell.addEventListener("click", function () {
            markCell(index, cell);
        });

        board.appendChild(cell);
    });
}

    // Izvlacenje brojeva

    function drawNumber() {
        if (gameOver || drawnNumbers.length === 75) {
            return;
        }

        let number;

        do {
            number = Math.floor(Math.random() * 75) + 1;
        } while (drawnNumbers.includes(number));

        drawnNumbers.push(number);
        const cellIndex = card.indexOf(number);

        if (cellIndex !== -1) {
            board.children[cellIndex].disabled = false;
        }

        drawnNumber.textContent = number;

        counter.textContent =
            "Izvučeno brojeva: " + drawnNumbers.length + " / 75";

        const historyItem = document.createElement("span");

        historyItem.classList.add("bingo-history-number");
        historyItem.textContent = number;

        history.appendChild(historyItem);

        if (card.includes(number)) {
            status.textContent =
                "Pronađi i označi broj " + number + "!";
        } else {
            status.textContent =
                "Broj " + number + " nije na tvojoj kartici.";
        }

        if (drawnNumbers.length === 75) {
            drawButton.disabled = true;
            status.textContent =
                "Svi brojevi su izvučeni. Označi preostala polja.";
        }
    }

    // Oznacavanje polja
    function markCell(index, cell) {
    if (gameOver || markedCells.includes(index)) {
        return;
    }

    const number = card[index];

    if (!drawnNumbers.includes(number)) {
        return;
    }

    markedCells.push(index);

    cell.classList.add("marked");
    cell.disabled = true;

    status.textContent = "Označen broj: " + number;

    checkBingo();
}

    // Provjera pobjede

    function checkBingo() {
        const winningLines = [
            [0, 1, 2, 3, 4],
            [5, 6, 7, 8, 9],
            [10, 11, 12, 13, 14],
            [15, 16, 17, 18, 19],
            [20, 21, 22, 23, 24],

            [0, 5, 10, 15, 20],
            [1, 6, 11, 16, 21],
            [2, 7, 12, 17, 22],
            [3, 8, 13, 18, 23],
            [4, 9, 14, 19, 24],

            [0, 6, 12, 18, 24],
            [4, 8, 12, 16, 20]
        ];

        for (const line of winningLines) {
            const winner = line.every(function (index) {
                return markedCells.includes(index);
            });

            if (winner) {
                gameOver = true;
                drawButton.disabled = true;

                Array.from(board.children).forEach(function (cell) {
                    cell.disabled = true;
                });

                status.textContent =
                    "BINGO! Čestitamo, pobijedili ste!";

                line.forEach(function (index) {
                    board.children[index].classList.add("winner");
                });

                return;
            }
        }
    }

    // Pokretanje nove igre

    function startGame() {
        card = [];
        drawnNumbers = [];
        markedCells = [12];
        gameOver = false;

        drawnNumber.textContent = "?";
        status.textContent = "Igra je spremna.";
        counter.textContent = "Izvučeno brojeva: 0 / 75";

        history.innerHTML = "";
        drawButton.disabled = false;

        generateCard();
        renderBoard();
    }

    drawButton.addEventListener("click", drawNumber);
    newGameButton.addEventListener("click", startGame);

    startGame();
}
