function initKanban() {
    const board = document.getElementById("kb-board");
    const status = document.getElementById("kb-status");

    const addButton = document.getElementById("kb-add");
    const clearButton = document.getElementById("kb-clear");

    const taskModal = document.getElementById("kb-task-modal");
    const taskForm = document.getElementById("kb-task-form");
    const taskInput = document.getElementById("kb-task-input");
    const taskTitle = document.getElementById("kb-modal-title");
    const taskSubmit = document.getElementById("kb-task-submit");
    const taskCancel = document.getElementById("kb-task-cancel");

    const clearModal = document.getElementById("kb-clear-modal");
    const clearYes = document.getElementById("kb-clear-yes");
    const clearNo = document.getElementById("kb-clear-no");

    const pngButton = document.getElementById("kb-png");
    const pdfButton = document.getElementById("kb-pdf");
    const emailButton = document.getElementById("kb-email");

    const storageKey = "ipiKanbanTasks";

    const statuses = {
        todo: "To Do",
        progress: "In Progress",
        done: "Done"
    };

    let tasks = [];
    let editingId = null;
    let draggedId = null;

    // Prikaz statusa

    function showStatus(message) {
        status.textContent = message;
    }

    // Cuvanje zadataka

    function saveTasks() {
        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(tasks)
            );

            showStatus("Promjene su automatski sačuvane.");

        } catch (error) {
            console.error(error);

            showStatus("Promjene nije moguće sačuvati.");
        }
    }

    // Ucitavanje zadataka

    function loadTasks() {
        try {
            const savedTasks = localStorage.getItem(storageKey);

            if (savedTasks) {
                const parsedTasks = JSON.parse(savedTasks);

                if (Array.isArray(parsedTasks)) {
                    tasks = parsedTasks.filter(function (task) {
                        return task &&
                            typeof task.id === "string" &&
                            typeof task.text === "string" &&
                            Object.hasOwn(statuses, task.status);
                    });
                }
            }

        } catch (error) {
            console.error(error);
            tasks = [];

            showStatus("Greška prilikom učitavanja zadataka.");
        }
    }

    // Azuriranje brojaca

    function updateCounters() {
        Object.keys(statuses).forEach(function (columnStatus) {
            const count = tasks.filter(function (task) {
                return task.status === columnStatus;
            }).length;

            const counter = board.querySelector(
                '[data-status="' + columnStatus + '"] .kb-count'
            );

            counter.textContent = count;
        });
    }

    // Otvaranje modala

    function openTaskModal(taskId = null) {
        editingId = taskId;

        if (taskId !== null) {
            const task = tasks.find(function (item) {
                return item.id === taskId;
            });

            if (!task) {
                return;
            }

            taskTitle.textContent = "Uredi zadatak";
            taskSubmit.textContent = "Sačuvaj";
            taskInput.value = task.text;

        } else {
            taskTitle.textContent = "Dodaj zadatak";
            taskSubmit.textContent = "Dodaj";
            taskInput.value = "";
        }

        taskModal.style.display = "block";

        taskInput.focus();
    }

    function closeTaskModal() {
        taskModal.style.display = "none";

        editingId = null;
        taskInput.value = "";
    }

    // Dodavanje i uredjivanje zadatka

    taskForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const text = taskInput.value.trim();

        if (text === "") {
            showStatus("Unesite naziv zadatka.");
            taskInput.focus();

            return;
        }

        if (editingId !== null) {
            const task = tasks.find(function (item) {
                return item.id === editingId;
            });

            if (task) {
                task.text = text;
            }

        } else {
            const newTask = {
                id: Date.now().toString() +
                    Math.random().toString(36).slice(2),
                text: text,
                status: "todo"
            };

            tasks.push(newTask);
        }

        closeTaskModal();
        saveTasks();
        renderBoard();
    });

    addButton.addEventListener("click", function () {
        openTaskModal();
    });

    taskCancel.addEventListener("click", closeTaskModal);

    taskModal.addEventListener("click", function (event) {
        if (event.target === taskModal) {
            closeTaskModal();
        }
    });

    // Brisanje pojedinacnog zadatka

    function deleteTask(taskId) {
        const confirmed = confirm(
            "Da li želite obrisati ovaj zadatak?"
        );

        if (!confirmed) {
            return;
        }

        tasks = tasks.filter(function (task) {
            return task.id !== taskId;
        });

        saveTasks();
        renderBoard();
    }

    // Premjestanje zadatka

    function moveTask(taskId, newStatus) {
        if (!Object.hasOwn(statuses, newStatus)) {
            return;
        }

        const task = tasks.find(function (item) {
            return item.id === taskId;
        });

        if (!task) {
            return;
        }

        if (task.status === newStatus) {
            return;
        }

        task.status = newStatus;

        saveTasks();
        renderBoard();
    }

    // Kreiranje HTML elementa zadatka

    function createTask(task) {
        const element = document.createElement("div");

        element.classList.add("kb-task");
        element.draggable = true;
        element.dataset.id = task.id;

        const text = document.createElement("p");

        text.classList.add("kb-task-text");
        text.textContent = task.text;

        element.appendChild(text);

        // Dugmad za uredjivanje i brisanje

        const actions = document.createElement("div");

        actions.classList.add("kb-task-actions");

        const editButton = document.createElement("button");

        editButton.textContent = "Uredi";

        editButton.addEventListener("click", function () {
            openTaskModal(task.id);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Obriši";
        deleteButton.classList.add("kb-delete");

        deleteButton.addEventListener("click", function () {
            deleteTask(task.id);
        });

        // Dodatno premjestanje preko padajuce liste

        const moveSelect = document.createElement("select");

        moveSelect.setAttribute(
            "aria-label",
            "Premjesti zadatak"
        );

        Object.keys(statuses).forEach(function (key) {
            const option = document.createElement("option");

            option.value = key;
            option.textContent = statuses[key];

            moveSelect.appendChild(option);
        });

        moveSelect.value = task.status;

        moveSelect.addEventListener("change", function () {
            moveTask(task.id, moveSelect.value);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        actions.appendChild(moveSelect);

        element.appendChild(actions);

        // Pocetak povlacenja

        element.addEventListener("dragstart", function (event) {
            draggedId = task.id;

            event.dataTransfer.setData("text/plain", task.id);
            event.dataTransfer.effectAllowed = "move";

            element.classList.add("dragging");
        });

        // Zavrsetak povlacenja

        element.addEventListener("dragend", function () {
            draggedId = null;

            element.classList.remove("dragging");

            board.querySelectorAll(".kb-task-list").forEach(
                function (list) {
                    list.classList.remove("drag-over");
                }
            );
        });

        return element;
    }

    // Prikaz svih zadataka

    function renderBoard() {
        board.querySelectorAll(".kb-task-list").forEach(
            function (list) {
                list.innerHTML = "";
            }
        );

        tasks.forEach(function (task) {
            const list = board.querySelector(
                '[data-status="' + task.status + '"] .kb-task-list'
            );

            if (list) {
                list.appendChild(createTask(task));
            }
        });

        updateCounters();
    }

    // Drag and Drop izmedju kolona

    board.querySelectorAll(".kb-task-list").forEach(
        function (list) {
            list.addEventListener("dragover", function (event) {
                if (draggedId === null) {
                    return;
                }

                event.preventDefault();

                event.dataTransfer.dropEffect = "move";

                list.classList.add("drag-over");
            });

            list.addEventListener("dragleave", function (event) {
                if (!list.contains(event.relatedTarget)) {
                    list.classList.remove("drag-over");
                }
            });

            list.addEventListener("drop", function (event) {
                event.preventDefault();

                list.classList.remove("drag-over");

                if (draggedId === null) {
                    return;
                }

                const taskId = event.dataTransfer.getData(
                    "text/plain"
                );

                const column = list.closest(".kb-column");

                const newStatus = column.dataset.status;

                draggedId = null;

                moveTask(taskId, newStatus);

                board.querySelectorAll(".dragging").forEach(
                    function (task) {
                        task.classList.remove("dragging");
                    }
                );
            });
        }
    );

    // Ciscenje kompletne ploce

    clearButton.addEventListener("click", function () {
        clearModal.style.display = "block";
    });

    clearNo.addEventListener("click", function () {
        clearModal.style.display = "none";
    });

    clearModal.addEventListener("click", function (event) {
        if (event.target === clearModal) {
            clearModal.style.display = "none";
        }
    });

    clearYes.addEventListener("click", function () {
        tasks = [];

        clearModal.style.display = "none";

        saveTasks();
        renderBoard();

        showStatus("Kanban ploča je očišćena.");
    });

    // Izvoz ploce

    async function exportBoard(format) {
        pngButton.disabled = true;
        pdfButton.disabled = true;

        const controls = board.querySelectorAll(
            ".kb-task-actions"
        );

        controls.forEach(function (control) {
            control.style.display = "none";
        });

        try {
            if (format === "png") {
                await exportPNG(board, "kanban_board");
            } else {
                await exportPDF(board, "kanban_board");
            }

        } finally {
            controls.forEach(function (control) {
                control.style.display = "";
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
        openEmailModal("Kanban Board");
    });

    // Inicijalizacija

    loadTasks();
    renderBoard();
}