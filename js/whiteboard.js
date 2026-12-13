function initWhiteboard() {
    const canvas = document.getElementById("wb-canvas");
    const ctx = canvas.getContext("2d");

    const colorPicker = document.getElementById("wb-color");
    const brushSize = document.getElementById("wb-size");
    const sizeValue = document.getElementById("wb-size-value");

    const drawButton = document.getElementById("wb-draw");
    const eraserButton = document.getElementById("wb-eraser");
    const clearButton = document.getElementById("wb-clear");

    const pngButton = document.getElementById("wb-png");
    const pdfButton = document.getElementById("wb-pdf");
    const emailButton = document.getElementById("wb-email");

    const status = document.getElementById("wb-status");

    const colorButtons =
        document.querySelectorAll(".wb-color-btn");

    let drawing = false;
    let activePointer = null;
    let currentColor = colorPicker.value;
    let isErasing = false;

    // Bijela pozadina ploce

    function fillBackground() {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Izracun koordinata

    function getPosition(event) {
        const rect = canvas.getBoundingClientRect();

        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        return {
            x: (event.clientX - rect.left) * scaleX,
            y: (event.clientY - rect.top) * scaleY
        };
    }

    // Pocetak crtanja

    function startDraw(event) {
        if (drawing || event.button !== 0) {
            return;
        }

        event.preventDefault();

        drawing = true;
        activePointer = event.pointerId;

        canvas.setPointerCapture(event.pointerId);

        const position = getPosition(event);

        const size = Number(brushSize.value);

        ctx.strokeStyle = isErasing
            ? "#FFFFFF"
            : currentColor;

        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = size;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();

        ctx.arc(
            position.x,
            position.y,
            size / 2,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(position.x, position.y);
    }

    // Crtanje linije

    function draw(event) {
        if (!drawing || event.pointerId !== activePointer) {
            return;
        }

        event.preventDefault();

        const position = getPosition(event);

        ctx.lineWidth = Number(brushSize.value);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.strokeStyle = isErasing
            ? "#FFFFFF"
            : currentColor;

        ctx.lineTo(position.x, position.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(position.x, position.y);
    }

    // Zavrsetak crtanja

    function endDraw(event) {
        if (event.pointerId !== activePointer) {
            return;
        }

        drawing = false;
        activePointer = null;

        ctx.beginPath();
    }

    // Dogadjaji misa i ekrana na dodir

    canvas.addEventListener("pointerdown", startDraw);
    canvas.addEventListener("pointermove", draw);
    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);
    canvas.addEventListener("lostpointercapture", endDraw);

    // Odabir alata

    function selectDraw() {
        isErasing = false;

        drawButton.classList.add("active");
        eraserButton.classList.remove("active");

        canvas.classList.remove("erasing");

        status.textContent = "Aktivan alat: Kist";
    }

    function selectEraser() {
        isErasing = true;

        eraserButton.classList.add("active");
        drawButton.classList.remove("active");

        canvas.classList.add("erasing");

        status.textContent = "Aktivan alat: Gumica";
    }

    drawButton.addEventListener("click", selectDraw);
    eraserButton.addEventListener("click", selectEraser);

    // Promjena boje

    function selectColor(color) {
        currentColor = color;
        colorPicker.value = color;

        colorButtons.forEach(function (button) {
            button.classList.toggle(
                "active",
                button.dataset.color.toLowerCase() ===
                color.toLowerCase()
            );
        });

        selectDraw();
    }

    colorPicker.addEventListener("input", function () {
        selectColor(colorPicker.value);
    });

    colorButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectColor(button.dataset.color);
        });
    });

    // Promjena velicine kista

    brushSize.addEventListener("input", function () {
        sizeValue.textContent = brushSize.value + " px";
    });

    // Ciscenje ploce

    clearButton.addEventListener("click", function () {
        const confirmed = confirm(
            "Da li želite obrisati cijelu ploču?"
        );

        if (confirmed) {
            fillBackground();
            ctx.beginPath();

            status.textContent = "Ploča je očišćena.";
        }
    });

    // Izvoz u PNG

    pngButton.addEventListener("click", function () {
        exportPNG(canvas, "whiteboard");
    });

    // Izvoz u PDF

    pdfButton.addEventListener("click", function () {
        exportPDF(canvas, "whiteboard");
    });

    // Slanje emailom

    emailButton.addEventListener("click", function () {
        openEmailModal("Whiteboard");
    });

    // Inicijalizacija

    fillBackground();
    selectColor(currentColor);

    sizeValue.textContent = brushSize.value + " px";
}