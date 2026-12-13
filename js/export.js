// Pretvaranje elementa u Canvas

async function getExportCanvas(element) {
    if (element instanceof HTMLCanvasElement) {
        return element;
    }

    return await html2canvas(element, {
        backgroundColor: "#FFFFFF",
        scale: 2,
        useCORS: true
    });
}

// Snimanje kao PNG

async function exportPNG(element, fileName) {
    try {
        const canvas = await getExportCanvas(element);

        const link = document.createElement("a");

        link.download = fileName + ".png";
        link.href = canvas.toDataURL("image/png");

        link.click();

    } catch (error) {
        console.error(error);
        alert("Došlo je do greške prilikom snimanja PNG datoteke.");
    }
}

// Snimanje kao PDF

async function exportPDF(element, fileName) {
    try {
        const canvas = await getExportCanvas(element);

        const image = canvas.toDataURL("image/png");

        const orientation =
            canvas.width >= canvas.height ? "landscape" : "portrait";

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF({
            orientation: orientation,
            unit: "mm",
            format: "a4"
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const margin = 10;

        const scale = Math.min(
            (pageWidth - margin * 2) / canvas.width,
            (pageHeight - margin * 2) / canvas.height
        );

        const imageWidth = canvas.width * scale;
        const imageHeight = canvas.height * scale;

        const x = (pageWidth - imageWidth) / 2;
        const y = (pageHeight - imageHeight) / 2;

        pdf.addImage(
            image,
            "PNG",
            x,
            y,
            imageWidth,
            imageHeight
        );

        pdf.save(fileName + ".pdf");

    } catch (error) {
        console.error(error);
        alert("Došlo je do greške prilikom snimanja PDF datoteke.");
    }
}

// Email modal - prilagodjeno iz Kanban vjezbe

function openEmailModal(boardName) {
    const modal = document.getElementById("export-modal");
    const emailInput = document.getElementById("export-email");
    const emailForm = document.getElementById("export-form");
    const cancelButton = document.getElementById("export-cancel");

    modal.style.display = "block";

    emailInput.value = "";
    emailInput.focus();

    function closeModal() {
        modal.style.display = "none";
    }

    cancelButton.onclick = closeModal;

    modal.onclick = function (event) {
        if (event.target === modal) {
            closeModal();
        }
    };

    emailForm.onsubmit = function (event) {
        event.preventDefault();

        const email = emailInput.value.trim();

        if (!emailInput.checkValidity()) {
            emailInput.reportValidity();
            return;
        }

        const subject = encodeURIComponent(
            "IPI Akademija - " + boardName
        );

        const body = encodeURIComponent(
            "Poštovani,\n\n" +
            "Šaljem sadržaj svoje ploče: " + boardName +
            ".\n\nSrdačan pozdrav."
        );

        window.location.href =
            "mailto:" + encodeURIComponent(email) +
            "?subject=" + subject +
            "&body=" + body;

        closeModal();
    };
}