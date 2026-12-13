function initVisionboard() {
    const board = document.getElementById("vb-board");

    const addNoteButton = document.getElementById("vb-add-note");
    const addImageButton = document.getElementById("vb-add-image");
    const addQuoteButton = document.getElementById("vb-add-quote");
    const uploadButton = document.getElementById("vb-upload");
    const fileInput = document.getElementById("vb-file");

    const saveButton = document.getElementById("vb-save");
    const loadButton = document.getElementById("vb-load");
    const clearButton = document.getElementById("vb-clear");

    const pngButton = document.getElementById("vb-png");
    const pdfButton = document.getElementById("vb-pdf");
    const emailButton = document.getElementById("vb-email");

    const status = document.getElementById("vb-status");

    const storageKey = "ipiVisionBoardItems";

    let highestZIndex = 1;

    const colors = [
        "color1",
        "color2",
        "color3",
        "color4",
        "color5",
        "color6"
    ];

    const sampleImages = [
        "assets/visionboard/slika1.png",
        "assets/visionboard/slika2.png",
        "assets/visionboard/slika3.png",
        "assets/visionboard/slika4.png"
    ];

    const sampleQuotes = [
        "Svaki veliki cilj počinje malim korakom.",
        "Znanje je ključ uspjeha.",
        "Uči danas za bolje sutra.",
        "Ideje postaju stvarnost kroz trud.",
        "Uspjeh zahtijeva strpljenje i upornost."
    ];

    // Nasumicni odabir elementa iz niza

    function randomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    // Prikaz statusa

    function showStatus(message) {
        status.textContent = message;
    }

    // Ogranicavanje pozicije unutar ploce

    function setPosition(item, x, y) {
        const maxX = Math.max(
            0,
            board.clientWidth - item.offsetWidth
        );

        const maxY = Math.max(
            0,
            board.clientHeight - item.offsetHeight
        );

        x = Math.max(0, Math.min(x, maxX));
        y = Math.max(0, Math.min(y, maxY));

        item.style.left = x + "px";
        item.style.top = y + "px";
    }

    // Povlacenje elemenata

    function makeDraggable(item, handle) {
        let dragging = false;
        let pointerId = null;

        let offsetX = 0;
        let offsetY = 0;

        handle.addEventListener("pointerdown", function (event) {
            if (event.button !== 0 || dragging) {
                return;
            }

            event.preventDefault();

            dragging = true;
            pointerId = event.pointerId;

            const rect = item.getBoundingClientRect();

            offsetX = event.clientX - rect.left;
            offsetY = event.clientY - rect.top;

            highestZIndex++;

            item.style.zIndex = highestZIndex;

            handle.setPointerCapture(event.pointerId);
        });

        handle.addEventListener("pointermove", function (event) {
            if (!dragging || event.pointerId !== pointerId) {
                return;
            }

            const boardRect = board.getBoundingClientRect();

            const x =
                event.clientX - boardRect.left - offsetX;

            const y =
                event.clientY - boardRect.top - offsetY;

            setPosition(item, x, y);
        });

        function stopDragging(event) {
            if (event.pointerId !== pointerId) {
                return;
            }

            dragging = false;
            pointerId = null;
        }

        handle.addEventListener("pointerup", stopDragging);
        handle.addEventListener("pointercancel", stopDragging);
        handle.addEventListener("lostpointercapture", stopDragging);
    }

    // Kreiranje elementa na ploci

    function createItem(type, content, color, x, y) {
        const item = document.createElement("div");

        item.classList.add("vb-item");

        item.dataset.type = type;

        highestZIndex++;

        item.style.zIndex = highestZIndex;

        if (type === "note") {
            item.classList.add("vb-note");

            const selectedColor = colors.includes(color)
                ? color
                : randomItem(colors);

            item.classList.add(selectedColor);
            item.dataset.color = selectedColor;

        } else if (type === "quote") {
            item.classList.add("vb-quote");

        } else if (type === "image") {
            item.classList.add("vb-image");
        }

        // Rucka za povlacenje

        const handle = document.createElement("div");

        handle.classList.add("vb-drag-handle");
        handle.textContent = "⠿";
        handle.title = "Povuci element";

        item.appendChild(handle);

        // Dugme za brisanje

        const deleteButton = document.createElement("button");

        deleteButton.classList.add("vb-delete");

        deleteButton.textContent = "×";
        deleteButton.title = "Obriši element";

        deleteButton.setAttribute(
            "aria-label",
            "Obriši element"
        );

        deleteButton.addEventListener("click", function () {
            item.remove();

            showStatus("Element je obrisan.");
        });

        item.appendChild(deleteButton);

        // Sadrzaj elementa

        if (type === "image") {
            const image = document.createElement("img");

            image.src = content;
            image.alt = "Vision Board slika";
            image.draggable = false;

            image.addEventListener("load", function () {
                setPosition(
                    item,
                    item.offsetLeft,
                    item.offsetTop
                );
            });

            item.appendChild(image);

        } else {
            const text = document.createElement("div");

            text.classList.add("vb-text");
            text.contentEditable = "true";
            text.textContent = content;

            text.addEventListener("paste", function (event) {
                event.preventDefault();

                const plainText =
                    event.clipboardData.getData("text/plain");

                document.execCommand(
                    "insertText",
                    false,
                    plainText
                );
            });

            text.addEventListener("input", function () {
                setPosition(
                    item,
                    item.offsetLeft,
                    item.offsetTop
                );
            });

            item.appendChild(text);
        }

        board.appendChild(item);

        const randomX = Math.random() * Math.max(
            0,
            board.clientWidth - item.offsetWidth
        );

        const randomY = Math.random() * Math.max(
            0,
            board.clientHeight - item.offsetHeight
        );

        setPosition(
            item,
            x === undefined ? randomX : x,
            y === undefined ? randomY : y
        );

        makeDraggable(item, handle);

        return item;
    }

    // Dodavanje biljeske

    addNoteButton.addEventListener("click", function () {
        createItem(
            "note",
            "Napiši svoju bilješku...",
            randomItem(colors)
        );

        showStatus("Dodana je nova bilješka.");
    });

    // Dodavanje originalne slike

    addImageButton.addEventListener("click", function () {
        createItem(
            "image",
            randomItem(sampleImages)
        );

        showStatus("Dodana je nova slika.");
    });

    // Dodavanje citata

    addQuoteButton.addEventListener("click", function () {
        createItem(
            "quote",
            randomItem(sampleQuotes)
        );

        showStatus("Dodan je novi citat.");
    });

    // Dodavanje vlastite slike

    uploadButton.addEventListener("click", function () {
        fileInput.click();
    });

    fileInput.addEventListener("change", function () {
        const file = fileInput.files[0];

        if (!file) {
            return;
        }

        const allowedTypes = [
            "image/png",
            "image/jpeg",
            "image/webp",
            "image/gif"
        ];

        if (!allowedTypes.includes(file.type)) {
            showStatus("Odaberite ispravnu sliku.");

            fileInput.value = "";

            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Maksimalna veličina slike je 2 MB.");

            fileInput.value = "";

            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {
            createItem(
                "image",
                event.target.result
            );

            showStatus("Vlastita slika je dodana.");
        };

        reader.onerror = function () {
            showStatus("Slika nije mogla biti učitana.");
        };

        reader.readAsDataURL(file);

        fileInput.value = "";
    });

    // Spremanje ploce

    function saveBoard() {
        const items = [];

        board.querySelectorAll(".vb-item").forEach(
            function (item) {
                const type = item.dataset.type;

                let content;

                if (type === "image") {
                    content = item.querySelector("img")
                        .getAttribute("src");
                } else {
                    content = item.querySelector(".vb-text")
                        .innerText;
                }

                items.push({
                    type: type,
                    content: content,
                    color: item.dataset.color || "",
                    x: item.offsetLeft,
                    y: item.offsetTop,
                    zIndex: Number(item.style.zIndex)
                });
            }
        );

        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(items)
            );

            showStatus("Ploča je uspješno sačuvana.");

        } catch (error) {
            console.error(error);

            showStatus(
                "Ploču nije moguće sačuvati. Provjerite prostor za pohranu."
            );
        }
    }

    // Ucitavanje ploce

    function loadBoard() {
        const savedData = localStorage.getItem(storageKey);

        if (!savedData) {
            showStatus("Nema prethodno sačuvane ploče.");

            return;
        }

        try {
            const items = JSON.parse(savedData);

            if (!Array.isArray(items)) {
                throw new Error("Neispravni podaci.");
            }

            board.innerHTML = "";
            highestZIndex = 1;

            items.forEach(function (item) {
                if (!["note", "quote", "image"].includes(item.type)) {
                    return;
                }

                const element = createItem(
                    item.type,
                    item.content,
                    item.color,
                    item.x,
                    item.y
                );

                element.style.zIndex = item.zIndex || 1;

                highestZIndex = Math.max(
                    highestZIndex,
                    item.zIndex || 1
                );
            });

            showStatus("Sačuvana ploča je učitana.");

        } catch (error) {
            console.error(error);

            showStatus("Greška prilikom učitavanja ploče.");
        }
    }

    saveButton.addEventListener("click", saveBoard);
    loadButton.addEventListener("click", loadBoard);

    // Ciscenje ploce

    clearButton.addEventListener("click", function () {
        const confirmed = confirm(
            "Da li želite obrisati cijelu ploču i sačuvane podatke?"
        );

        if (confirmed) {
            board.innerHTML = "";

            localStorage.removeItem(storageKey);

            highestZIndex = 1;

            showStatus("Ploča je očišćena.");
        }
    });

    // Priprema ploce za izvoz

    async function exportBoard(format) {
        pngButton.disabled = true;
        pdfButton.disabled = true;

        const controls = board.querySelectorAll(
            ".vb-delete, .vb-drag-handle"
        );

        controls.forEach(function (control) {
            control.style.visibility = "hidden";
        });

        try {
            if (format === "png") {
                await exportPNG(board, "visionboard");
            } else {
                await exportPDF(board, "visionboard");
            }
        } finally {
            controls.forEach(function (control) {
                control.style.visibility = "";
            });

            pngButton.disabled = false;
            pdfButton.disabled = false;
        }
    }

    pngButton.addEventListener("click", function () {
        exportBoard("png");
    });

    pdfButton.addEventListener("click", function () {
        exportBoard("pdf");
    });

    // Slanje emailom

    emailButton.addEventListener("click", function () {
        openEmailModal("Vision Board");
    });

    // Prilagodjavanje pozicije velicini ploce

    const resizeObserver = new ResizeObserver(function () {
        if (!board.isConnected) {
            resizeObserver.disconnect();
            return;
        }

        board.querySelectorAll(".vb-item").forEach(
            function (item) {
                setPosition(
                    item,
                    item.offsetLeft,
                    item.offsetTop
                );
            }
        );
    });

    resizeObserver.observe(board);

    // Automatsko ucitavanje sacuvane ploce

    if (localStorage.getItem(storageKey)) {
        loadBoard();
    } else {
        showStatus("Ploča je spremna za korištenje.");
    }
}