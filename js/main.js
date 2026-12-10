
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
        <p>Dobro dosli na IPI Akademiju.</p>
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
        <p>Dobro dosli u Bingo igru.</p>
    `,

    "kviz": `
        <h2>Kviz</h2>
        <p>Testirajte svoje znanje.</p>
    `,

    "whiteboard": `
        <h2>Whiteboard</h2>
        <p>Interaktivna ploca za crtanje.</p>
    `,

    "visionboard": `
        <h2>Visual Board</h2>
        <p>Kreirajte vlastitu vizuelnu plocu.</p>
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

// Funkcija za prikaz odabrane stranice

function showPage(page) {
    if (Object.hasOwn(pages, page)) {
        mainContent.innerHTML = pages[page];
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
