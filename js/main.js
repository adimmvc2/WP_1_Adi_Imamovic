// Student Fun Zone - padajuci meni

const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownMenu = document.querySelector(".dropdown-menu");

dropdownBtn.addEventListener("click", function () {
    dropdownMenu.classList.toggle("show");
});

document.addEventListener("click", function (event) {
    if (!event.target.closest(".dropdown")) {
        dropdownMenu.classList.remove("show");
    }
});

const dropdownLinks = document.querySelectorAll(".dropdown-menu a");

dropdownLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        dropdownMenu.classList.remove("show");
    });
});

// Dinamicka navigacija

const mainContent = document.getElementById("main-content");

const homeContent = mainContent.innerHTML;

const pages = {
    "pocetna": homeContent,

    "o-nama": `
        <h2>O nama</h2>
        <p>Dobro došli na IPI Akademiju.</p>
    `,

    "studij": `
        <h2>Studijski programi</h2>
        <p>Informacije o studijskim programima.</p>
    `,

    "kontakt": `
        <h2>Kontakt</h2>
        <p>Kontakt informacije IPI Akademije.</p>
    `,

    "bingo": `
        <h2>Bingo</h2>
        <p>Popuni red, kolonu ili dijagonalu i osvoji Bingo!</p>

        <div class="bingo-container">

            <div class="bingo-number">
                <p>Posljednji izvučeni broj</p>
                <div id="drawn-number">?</div>
            </div>

            <div class="bingo-controls">
                <button id="draw-number">Izvuci broj</button>
                <button id="new-game">Nova igra</button>
            </div>

            <div class="bingo-letters">
                <span>B</span>
                <span>I</span>
                <span>N</span>
                <span>G</span>
                <span>O</span>
            </div>

            <div id="bingo-board"></div>

            <p id="bingo-status">Igra je spremna.</p>

            <p id="bingo-counter">
                Izvučeno brojeva: 0 / 75
            </p>

            <div id="bingo-history"></div>

        </div>
    `,

    "kviz": `
        <h2>Kviz</h2>
        <p>Testirajte svoje znanje iz web programiranja.</p>

        <div class="quiz-container">

            <div class="quiz-header">
                <span id="quiz-progress">Pitanje 1 / 10</span>
                <span id="quiz-score">Bodovi: 0</span>
            </div>

            <div class="quiz-progress-track">
                <div id="quiz-progress-bar"></div>
            </div>

            <div id="quiz-game">

                <h3 id="quiz-question"></h3>

                <div id="quiz-answers"></div>

                <p id="quiz-feedback"></p>

                <div class="quiz-controls">

                    <button id="quiz-next" disabled>
                        Sljedeće pitanje
                    </button>

                    <button id="quiz-restart">
                        Novi kviz
                    </button>

                </div>

            </div>

            <div id="quiz-result" hidden>

                <h3>Kviz je završen!</h3>

                <div id="quiz-percentage"></div>

                <p id="quiz-final-score"></p>

                <p id="quiz-result-message"></p>

                <button id="quiz-play-again">
                    Igraj ponovo
                </button>

            </div>

        </div>
    `,

    "whiteboard": `
        <h2>Interaktivni Whiteboard</h2>

        <p>Crtajte, kreirajte i sačuvajte svoje ideje.</p>

        <div class="whiteboard-container">

            <div class="wb-toolbar">

                <div class="wb-control">

                    <label for="wb-color">Boja:</label>

                    <input
                        type="color"
                        id="wb-color"
                        value="#17345D"
                    >

                </div>

                <div class="wb-colors">

                    <button
                        class="wb-color-btn"
                        data-color="#000000"
                        style="background-color: #000000"
                        title="Crna"
                    ></button>

                    <button
                        class="wb-color-btn"
                        data-color="#17345D"
                        style="background-color: #17345D"
                        title="Tamnoplava"
                    ></button>

                    <button
                        class="wb-color-btn"
                        data-color="#3879DC"
                        style="background-color: #3879DC"
                        title="Plava"
                    ></button>

                    <button
                        class="wb-color-btn"
                        data-color="#DC2626"
                        style="background-color: #DC2626"
                        title="Crvena"
                    ></button>

                    <button
                        class="wb-color-btn"
                        data-color="#16834A"
                        style="background-color: #16834A"
                        title="Zelena"
                    ></button>

                    <button
                        class="wb-color-btn"
                        data-color="#F4B400"
                        style="background-color: #F4B400"
                        title="Žuta"
                    ></button>

                    <button
                        class="wb-color-btn"
                        data-color="#9333EA"
                        style="background-color: #9333EA"
                        title="Ljubičasta"
                    ></button>

                </div>

                <div class="wb-control">

                    <label for="wb-size">Veličina kista:</label>

                    <input
                        type="range"
                        id="wb-size"
                        min="1"
                        max="50"
                        value="3"
                    >

                    <span id="wb-size-value">3 px</span>

                </div>

            </div>

            <div class="wb-tools">

                <button id="wb-draw" class="active">
                    Crtaj
                </button>

                <button id="wb-eraser">
                    Gumica
                </button>

                <button id="wb-clear">
                    Očisti ploču
                </button>

            </div>

            <div class="wb-canvas-wrapper">

                <canvas
                    id="wb-canvas"
                    width="1200"
                    height="650"
                ></canvas>

            </div>

            <p id="wb-status">
                Aktivan alat: Kist
            </p>

            <div class="wb-export">

                <button id="wb-png">
                    Snimi kao PNG
                </button>

                <button id="wb-pdf">
                    Snimi kao PDF
                </button>

                <button id="wb-email">
                    Pošalji mailom
                </button>

            </div>

        </div>
    `,

    "visionboard": `
        <h2>Vision Board</h2>

        <p>
            Organizujte svoje ideje, ciljeve i inspiraciju.
        </p>

        <div class="vision-container">

            <div class="vb-toolbar">

                <button id="vb-add-note">
                    Dodaj bilješku
                </button>

                <button id="vb-add-image">
                    Dodaj sliku
                </button>

                <button id="vb-add-quote">
                    Dodaj citat
                </button>

                <button id="vb-upload">
                    Vlastita slika
                </button>

                <button id="vb-save">
                    Sačuvaj ploču
                </button>

                <button id="vb-load">
                    Učitaj ploču
                </button>

                <button id="vb-clear">
                    Očisti ploču
                </button>

                <input
                    type="file"
                    id="vb-file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    hidden
                >

            </div>

            <div class="vb-board-wrapper">

                <div id="vb-board"></div>

            </div>

            <p id="vb-status">
                Ploča je spremna za korištenje.
            </p>

            <div class="vb-export">

                <button id="vb-png">
                    Snimi kao PNG
                </button>

                <button id="vb-pdf">
                    Snimi kao PDF
                </button>

                <button id="vb-email">
                    Pošalji mailom
                </button>

            </div>

        </div>
    `,

    "kanban": `
        <h2>Kanban Board</h2>
        <p>Organizujte svoje zadatke.</p>
    `,

    "akvarijum": `
        <h2>Akvarijum</h2>
        <p>Kreirajte vlastiti interaktivni akvarijum.</p>
    `
};

// Prikaz odabrane stranice

function showPage(page) {
    if (Object.hasOwn(pages, page)) {
        mainContent.innerHTML = pages[page];

        if (page === "bingo") {
            initBingo();
        }

        if (page === "kviz") {
            initQuiz();
        }

        if (page === "whiteboard") {
            initWhiteboard();
        }

        if (page === "visionboard") {
            initVisionboard();
        }

    } else {
        mainContent.innerHTML = homeContent;
    }
}

// Ucitavanje stranice prema URL oznaci

function loadPage() {
    const page = window.location.hash.substring(1) || "pocetna";

    showPage(page);
}

window.addEventListener("hashchange", loadPage);

loadPage();