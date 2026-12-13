function initAquarium() {
    if (typeof window.destroyAquarium === "function") {
        window.destroyAquarium();
    }

    const tank = document.getElementById("aq-tank");
    const fishLayer = document.getElementById("aq-fish-layer");
    const decorationLayer = document.getElementById("aq-decoration-layer");
    const foodLayer = document.getElementById("aq-food-layer");
    const bubbleLayer = document.getElementById("aq-bubble-layer");

    const fishTypeSelect = document.getElementById("aq-fish-type");
    const decorationTypeSelect = document.getElementById("aq-decoration-type");

    const addFishButton = document.getElementById("aq-add-fish");
    const addDecorationButton = document.getElementById("aq-add-decoration");
    const feedButton = document.getElementById("aq-feed");
    const bubblesButton = document.getElementById("aq-bubbles");
    const clearButton = document.getElementById("aq-clear");

    const fishCountElement = document.getElementById("aq-fish-count");
    const decorationCountElement = document.getElementById("aq-decoration-count");
    const foodCountElement = document.getElementById("aq-food-count");

    const pngButton = document.getElementById("aq-png");
    const pdfButton = document.getElementById("aq-pdf");
    const emailButton = document.getElementById("aq-email");

    const statusElement = document.getElementById("aq-status");

    const storageKey = "ipiAquariumState";

    // Pet vrsta riba

    const fishTypes = {
        goldfish: {
            name: "Zlatna ribica",
            emoji: "🐠",
            size: 42,
            minSpeed: 0.7,
            maxSpeed: 1.4
        },

        tropical: {
            name: "Tropska riba",
            emoji: "🐟",
            size: 44,
            minSpeed: 0.8,
            maxSpeed: 1.6
        },

        puffer: {
            name: "Napuhanka",
            emoji: "🐡",
            size: 48,
            minSpeed: 0.6,
            maxSpeed: 1.1
        },

        shark: {
            name: "Morski pas",
            emoji: "🦈",
            size: 68,
            minSpeed: 1.1,
            maxSpeed: 2.0
        },

        blowfish: {
            name: "Riba klaun",
            emoji: "🐠",
            size: 35,
            minSpeed: 0.9,
            maxSpeed: 1.7,
            filter: "hue-rotate(25deg) saturate(1.8)"
        }
    };

    // Cetiri vrste dekoracija

    const decorationTypes = {
        plant: {
            emoji: "🌿",
            size: 48
        },

        coral: {
            emoji: "🪸",
            size: 44
        },

        rock: {
            emoji: "🪨",
            size: 42
        },

        shell: {
            emoji: "🐚",
            size: 36
        }
    };

    // Boje vode

    const waterColors = {
        blue: "Plava",
        turquoise: "Tirkizna",
        green: "Zelena",
        purple: "Ljubičasta",
        dark: "Tamna"
    };

    let fishList = [];
    let decorationList = [];
    let foodList = [];
    let bubbleList = [];

    let fishMap = new Map();
    let decorationMap = new Map();

    let animationId = null;
    let nextId = 1;
    let isDestroyed = false;
    let isExporting = false;

    let selectedWater = "blue";
    let lastFrameTime = null;

    // Dinamicko dodavanje novih opcija

    fishTypeSelect.innerHTML = "";

    Object.keys(fishTypes).forEach(function (type) {
        const option = document.createElement("option");

        option.value = type;
        option.textContent = fishTypes[type].name;

        fishTypeSelect.appendChild(option);
    });

    // Kontrola za boju vode

    const waterControl = document.createElement("div");

    waterControl.classList.add("aq-control");

    const waterLabel = document.createElement("label");

    waterLabel.htmlFor = "aq-water-color";
    waterLabel.textContent = "Boja vode";

    const waterSelect = document.createElement("select");

    waterSelect.id = "aq-water-color";

    Object.keys(waterColors).forEach(function (color) {
        const option = document.createElement("option");

        option.value = color;
        option.textContent = waterColors[color];

        waterSelect.appendChild(option);
    });

    waterControl.appendChild(waterLabel);
    waterControl.appendChild(waterSelect);

    clearButton.before(waterControl);

    // Uputstvo ispod akvarijuma

    const instructions = document.createElement("p");

    instructions.classList.add("aq-instructions");

    instructions.textContent =
        "Povucite ribu ili ukras mišem kako biste ga " +
        "premjestili. Kratkim klikom uklanjate element. " +
        "Na mobilnom uređaju koristite dodir.";

    tank.after(instructions);

    // Pomocne funkcije

    function showStatus(message) {
        statusElement.textContent = message;
    }

    function getTankWidth() {
        return tank.clientWidth;
    }

    function getTankHeight() {
        return tank.clientHeight;
    }

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function validNumber(value, fallback) {
        return Number.isFinite(value) ? value : fallback;
    }

    function generateId() {
        const id = nextId;

        nextId++;

        return id;
    }

    function updateStats() {
        fishCountElement.textContent = fishList.length;

        decorationCountElement.textContent =
            decorationList.length;

        foodCountElement.textContent = foodList.length;
    }

    // Promjena boje vode

    function changeWaterColor(color) {
        if (!Object.hasOwn(waterColors, color)) {
            color = "blue";
        }

        Object.keys(waterColors).forEach(function (item) {
            tank.classList.remove("water-" + item);
        });

        selectedWater = color;

        tank.classList.add("water-" + selectedWater);

        waterSelect.value = selectedWater;
    }

    waterSelect.addEventListener("change", function () {
        changeWaterColor(waterSelect.value);

        saveState();

        showStatus("Boja vode je promijenjena.");
    });

    // Cuvanje akvarijuma

    function saveState() {
        try {
            const data = {
                nextId: nextId,

                waterColor: selectedWater,

                fishList: fishList.map(function (fish) {
                    return {
                        id: fish.id,
                        type: fish.type,
                        x: fish.x,
                        y: fish.y,
                        direction: fish.direction,
                        speed: fish.speed,
                        wobble: fish.wobble
                    };
                }),

                decorationList: decorationList.map(
                    function (item) {
                        return {
                            id: item.id,
                            type: item.type,
                            x: item.x,
                            y: item.y
                        };
                    }
                )
            };

            localStorage.setItem(
                storageKey,
                JSON.stringify(data)
            );

            return true;

        } catch (error) {
            console.error(error);

            showStatus("Akvarijum nije moguće sačuvati.");

            return false;
        }
    }

    // Ucitavanje sacuvanog akvarijuma

    function loadState() {
        try {
            const saved = localStorage.getItem(storageKey);

            if (!saved) {
                return;
            }

            const data = JSON.parse(saved);

            if (!data || typeof data !== "object") {
                return;
            }

            if (Array.isArray(data.fishList)) {
                fishList = data.fishList.filter(function (fish) {
                    return fish &&
                        typeof fish.id === "number" &&
                        Object.hasOwn(fishTypes, fish.type);

                }).map(function (fish) {
                    return {
                        id: fish.id,
                        type: fish.type,
                        x: validNumber(fish.x, 20),
                        y: validNumber(fish.y, 50),
                        direction: fish.direction === -1 ? -1 : 1,
                        speed: validNumber(fish.speed, 1),
                        wobble: validNumber(fish.wobble, 0),
                        dragging: false
                    };
                });
            }

            if (Array.isArray(data.decorationList)) {
                decorationList = data.decorationList.filter(
                    function (item) {
                        return item &&
                            typeof item.id === "number" &&
                            Object.hasOwn(
                                decorationTypes,
                                item.type
                            );
                    }

                ).map(function (item) {
                    return {
                        id: item.id,
                        type: item.type,
                        x: validNumber(item.x, 20),

                        y: validNumber(
                            item.y,
                            getTankHeight() -
                            decorationTypes[item.type].size - 35
                        )
                    };
                });
            }

            nextId = validNumber(data.nextId, 1);

            const maxExistingId = Math.max(
                0,

                ...fishList.map(function (fish) {
                    return fish.id;
                }),

                ...decorationList.map(function (item) {
                    return item.id;
                })
            );

            nextId = Math.max(
                nextId,
                maxExistingId + 1
            );

            if (Object.hasOwn(waterColors, data.waterColor)) {
                selectedWater = data.waterColor;
            }

        } catch (error) {
            console.error(error);

            fishList = [];
            decorationList = [];
            nextId = 1;
            selectedWater = "blue";
        }
    }

    // Kreiranje nove ribe

    function createFishObject(type) {
        const config = fishTypes[type];

        return {
            id: generateId(),

            type: type,

            x: Math.random() * Math.max(
                10,
                getTankWidth() - config.size - 20
            ),

            y: 30 + Math.random() * Math.max(
                10,
                getTankHeight() - config.size - 110
            ),

            direction: Math.random() > 0.5 ? 1 : -1,

            speed: config.minSpeed +
                Math.random() *
                (config.maxSpeed - config.minSpeed),

            wobble: Math.random() * Math.PI * 2,

            dragging: false
        };
    }

    // Kreiranje novog ukrasa

    function createDecorationObject(type) {
        const config = decorationTypes[type];

        return {
            id: generateId(),

            type: type,

            x: Math.random() * Math.max(
                10,
                getTankWidth() - config.size - 20
            ),

            y: getTankHeight() - config.size - 35
        };
    }

    // Uklanjanje ribe

    function removeFish(id) {
        fishList = fishList.filter(function (fish) {
            return fish.id !== id;
        });

        const element = fishMap.get(id);

        if (element) {
            element.remove();

            fishMap.delete(id);
        }

        updateStats();

        showStatus("Riba je uklonjena iz akvarijuma.");

        saveState();
    }

    // Uklanjanje ukrasa

    function removeDecoration(id) {
        decorationList = decorationList.filter(
            function (item) {
                return item.id !== id;
            }
        );

        const element = decorationMap.get(id);

        if (element) {
            element.remove();

            decorationMap.delete(id);
        }

        updateStats();

        showStatus("Ukras je uklonjen iz akvarijuma.");

        saveState();
    }

    // Pozicioniranje ribe

    function positionSingleFish(fish) {
        const element = fishMap.get(fish.id);
        const config = fishTypes[fish.type];

        if (!element) {
            return;
        }

        fish.x = clamp(
            fish.x,
            0,
            Math.max(0, getTankWidth() - config.size)
        );

        fish.y = clamp(
            fish.y,
            0,
            Math.max(0, getTankHeight() - config.size)
        );

        const flip = fish.direction === 1 ? -1 : 1;

        element.style.transform =
            "translate(" +
            fish.x + "px, " +
            fish.y + "px) scaleX(" +
            flip + ")";

        element.style.width = config.size + "px";

        element.style.height = config.size + "px";
    }

    function positionFish() {
        fishList.forEach(positionSingleFish);
    }

    // Pozicioniranje dekoracija

    function positionSingleDecoration(item) {
        const element = decorationMap.get(item.id);

        const config = decorationTypes[item.type];

        if (!element) {
            return;
        }

        item.x = clamp(
            item.x,
            0,
            Math.max(0, getTankWidth() - config.size)
        );

        item.y = clamp(
            item.y,
            0,
            Math.max(0, getTankHeight() - config.size)
        );

        element.style.left = item.x + "px";
        element.style.top = item.y + "px";
    }

    function positionDecorations() {
        decorationList.forEach(positionSingleDecoration);
    }

    // Drag and Drop za ribe i dekoracije

    function makeDraggable(element, item, type) {
        let dragging = false;
        let moved = false;

        let pointerId = null;

        let startX = 0;
        let startY = 0;

        let offsetX = 0;
        let offsetY = 0;

        element.addEventListener(
            "pointerdown",
            function (event) {
                if (event.button !== 0 || dragging || isExporting) {
                    return;
                }

                event.preventDefault();

                dragging = true;
                moved = false;
                pointerId = event.pointerId;

                startX = event.clientX;
                startY = event.clientY;

                const rect = tank.getBoundingClientRect();

                offsetX =
                    event.clientX -
                    rect.left -
                    tank.clientLeft -
                    item.x;

                offsetY =
                    event.clientY -
                    rect.top -
                    tank.clientTop -
                    item.y;

                if (type === "fish") {
                    item.dragging = true;
                }

                element.classList.add("dragging");

                element.setPointerCapture(event.pointerId);
            }
        );

        element.addEventListener(
            "pointermove",
            function (event) {
                if (!dragging ||
                    event.pointerId !== pointerId) {
                    return;
                }

                const distance = Math.hypot(
                    event.clientX - startX,
                    event.clientY - startY
                );

                if (distance > 5) {
                    moved = true;
                }

                if (!moved) {
                    return;
                }

                const rect = tank.getBoundingClientRect();

                item.x =
                    event.clientX -
                    rect.left -
                    tank.clientLeft -
                    offsetX;

                item.y =
                    event.clientY -
                    rect.top -
                    tank.clientTop -
                    offsetY;

                if (type === "fish") {
                    positionSingleFish(item);
                } else {
                    positionSingleDecoration(item);
                }
            }
        );

        function stopDragging(event) {
            if (!dragging ||
                event.pointerId !== pointerId) {
                return;
            }

            dragging = false;
            pointerId = null;

            element.classList.remove("dragging");

            if (type === "fish") {
                item.dragging = false;
            }

            if (event.type !== "pointerup") {
                saveState();

                return;
            }

            // Kratak klik uklanja element

            if (!moved) {
                if (type === "fish") {
                    removeFish(item.id);
                } else {
                    removeDecoration(item.id);
                }

                return;
            }

            // Povlacenje samo premjesta element

            showStatus("Element je premješten.");

            saveState();
        }

        element.addEventListener(
            "pointerup",
            stopDragging
        );

        element.addEventListener(
            "pointercancel",
            stopDragging
        );

        element.addEventListener(
            "lostpointercapture",
            stopDragging
        );
    }

    // Prikaz riba

    function renderFish() {
        fishLayer.innerHTML = "";

        fishMap = new Map();

        fishList.forEach(function (fish) {
            const config = fishTypes[fish.type];

            const element = document.createElement("div");

            element.classList.add("aq-fish");

            element.textContent = config.emoji;

            element.style.fontSize = config.size + "px";

            element.style.width = config.size + "px";

            element.style.height = config.size + "px";

            element.title =
                config.name +
                " - Povuci za premještanje, klikni za brisanje";

            if (config.filter) {
                element.style.filter = config.filter;
            }

            fishLayer.appendChild(element);

            fishMap.set(fish.id, element);

            makeDraggable(element, fish, "fish");
        });

        positionFish();
    }

    // Prikaz dekoracija

    function renderDecorations() {
        decorationLayer.innerHTML = "";

        decorationMap = new Map();

        decorationList.forEach(function (item) {
            const config = decorationTypes[item.type];

            const element = document.createElement("div");

            element.classList.add("aq-decoration");

            element.textContent = config.emoji;

            element.style.fontSize = config.size + "px";

            element.style.width = config.size + "px";

            element.style.height = config.size + "px";

            element.title =
                "Povuci za premještanje, klikni za brisanje";

            decorationLayer.appendChild(element);

            decorationMap.set(item.id, element);

            makeDraggable(element, item, "decoration");
        });

        positionDecorations();
    }

    // Dodavanje ribe

    function addFish() {
        const type = fishTypeSelect.value;

        if (!Object.hasOwn(fishTypes, type)) {
            return;
        }

        if (fishList.length >= 15) {
            showStatus(
                "Maksimalan broj riba u akvarijumu je 15."
            );

            return;
        }

        fishList.push(createFishObject(type));

        renderFish();
        updateStats();

        showStatus(
            fishTypes[type].name +
            " je dodana u akvarijum."
        );

        saveState();
    }

    // Dodavanje dekoracije

    function addDecoration() {
        const type = decorationTypeSelect.value;

        if (!Object.hasOwn(decorationTypes, type)) {
            return;
        }

        if (decorationList.length >= 12) {
            showStatus(
                "Maksimalan broj ukrasa u akvarijumu je 12."
            );

            return;
        }

        decorationList.push(
            createDecorationObject(type)
        );

        renderDecorations();
        updateStats();

        showStatus("Novi ukras je dodan u akvarijum.");

        saveState();
    }

    // Hranjenje riba

    function feedFish() {
        if (fishList.length === 0) {
            showStatus("Prvo dodajte barem jednu ribu.");

            return;
        }

        const pellets = Math.min(
            8,
            fishList.length + 2,
            Math.max(0, 80 - foodList.length)
        );

        if (pellets === 0) {
            showStatus("U akvarijumu već ima dovoljno hrane.");

            return;
        }

        for (let i = 0; i < pellets; i++) {
            const pellet = document.createElement("div");

            pellet.classList.add("aq-food");

            const item = {
                x: 20 + Math.random() *
                    Math.max(20, getTankWidth() - 40),

                y: -10 - Math.random() * 60,

                speed: 1.2 + Math.random() * 1.1,

                element: pellet
            };

            pellet.style.left = item.x + "px";

            pellet.style.top = item.y + "px";

            foodLayer.appendChild(pellet);

            foodList.push(item);
        }

        updateStats();

        showStatus("Ribe su nahranjene.");
    }

    // Kreiranje mjehurica

    function createBubbleBurst() {
        const count = Math.min(
            12 + Math.floor(Math.random() * 6),
            Math.max(0, 150 - bubbleList.length)
        );

        if (count === 0) {
            showStatus("U akvarijumu već ima dovoljno mjehurića.");

            return;
        }

        for (let i = 0; i < count; i++) {
            const bubble = document.createElement("div");

            bubble.classList.add("aq-bubble");

            const size = 8 + Math.random() * 16;

            const item = {
                x: 15 + Math.random() *
                    Math.max(20, getTankWidth() - 30),

                y: getTankHeight() -
                    60 - Math.random() * 20,

                speed: 0.8 + Math.random() * 1.4,

                size: size,

                drift: -0.4 + Math.random() * 0.8,

                element: bubble
            };

            bubble.style.width = size + "px";

            bubble.style.height = size + "px";

            bubble.style.left = item.x + "px";

            bubble.style.top = item.y + "px";

            bubbleLayer.appendChild(bubble);

            bubbleList.push(item);
        }

        showStatus("Mjehurići su dodani u akvarijum.");
    }

    // Ciscenje akvarijuma

    function clearAquarium() {
        const confirmed = confirm(
            "Da li želite obrisati sve ribe i ukrase iz akvarijuma?"
        );

        if (!confirmed) {
            return;
        }

        fishList = [];
        decorationList = [];
        foodList = [];
        bubbleList = [];

        fishMap.clear();
        decorationMap.clear();

        fishLayer.innerHTML = "";
        decorationLayer.innerHTML = "";
        foodLayer.innerHTML = "";
        bubbleLayer.innerHTML = "";

        updateStats();

        showStatus("Akvarijum je očišćen.");

        saveState();
    }

    // Animacija plivanja

    function updateFishMovement(delta) {
        const width = getTankWidth();
        const height = getTankHeight();

        fishList.forEach(function (fish) {
            if (fish.dragging) {
                return;
            }

            const config = fishTypes[fish.type];

            const maxX = Math.max(
                0,
                width - config.size - 10
            );

            const maxY = Math.max(
                0,
                height - config.size
            );

            fish.x += fish.speed * fish.direction * delta;

            fish.wobble += 0.04 * delta;

            fish.y += Math.sin(fish.wobble) * 0.35 * delta;

            if (fish.x <= 0) {
                fish.x = 0;

                fish.direction = 1;
            }

            if (fish.x >= maxX) {
                fish.x = maxX;

                fish.direction = -1;
            }

            fish.y = clamp(
                fish.y,
                0,
                maxY
            );

            positionSingleFish(fish);
        });
    }

    // Kretanje hrane

    function updateFoodMovement(delta) {
        foodList = foodList.filter(function (item) {
            item.y += item.speed * delta;

            item.element.style.top = item.y + "px";

            if (item.y > getTankHeight() - 55) {
                item.element.remove();

                return false;
            }

            return true;
        });

        updateStats();
    }

    // Kretanje mjehurica

    function updateBubbleMovement(delta) {
        bubbleList = bubbleList.filter(function (item) {
            item.y -= item.speed * delta;

            item.x += item.drift * delta;

            item.element.style.top = item.y + "px";

            item.element.style.left = item.x + "px";

            if (item.y < -25) {
                item.element.remove();

                return false;
            }

            return true;
        });
    }

    // Glavna animacijska petlja

    function animationLoop(time) {
        if (isDestroyed) {
            return;
        }

        if (lastFrameTime === null) {
            lastFrameTime = time;
        }

        const delta = Math.min(
            (time - lastFrameTime) / 16.67,
            3
        );

        lastFrameTime = time;

        if (!isExporting) {
            updateFishMovement(delta);
            updateFoodMovement(delta);
            updateBubbleMovement(delta);
        }

        animationId = requestAnimationFrame(
            animationLoop
        );
    }

    // Snimanje kao PNG ili PDF

    async function exportAquarium(format) {
        if (isExporting) {
            return;
        }

        isExporting = true;

        pngButton.disabled = true;
        pdfButton.disabled = true;

        try {
            if (format === "png") {
                await exportPNG(
                    tank,
                    "akvarijum"
                );

            } else {
                await exportPDF(
                    tank,
                    "akvarijum"
                );
            }

        } finally {
            isExporting = false;

            pngButton.disabled = false;
            pdfButton.disabled = false;
        }
    }

    // Prilagodjavanje velicini ekrana

    function handleResize() {
        positionDecorations();
        positionFish();
    }

    // Povezivanje dugmadi

    addFishButton.addEventListener(
        "click",
        addFish
    );

    addDecorationButton.addEventListener(
        "click",
        addDecoration
    );

    feedButton.addEventListener(
        "click",
        feedFish
    );

    bubblesButton.addEventListener(
        "click",
        createBubbleBurst
    );

    clearButton.addEventListener(
        "click",
        clearAquarium
    );

    pngButton.addEventListener("click", function () {
        exportAquarium("png");
    });

    pdfButton.addEventListener("click", function () {
        exportAquarium("pdf");
    });

    emailButton.addEventListener("click", function () {
        openEmailModal("Akvarijum");
    });

    window.addEventListener("resize", handleResize);

    window.addEventListener("pagehide", saveState);

    // Inicijalizacija akvarijuma

    loadState();

    changeWaterColor(selectedWater);

    renderFish();

    renderDecorations();

    updateStats();

    if (fishList.length === 0 &&
        decorationList.length === 0) {

        showStatus(
            "Akvarijum je spreman. Dodajte ribu ili ukras."
        );

    } else {
        showStatus("Sačuvani akvarijum je učitan.");
    }

    animationId = requestAnimationFrame(animationLoop);

    // Zaustavljanje animacije pri promjeni stranice

    window.destroyAquarium = function () {
        isDestroyed = true;

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
        }

        window.removeEventListener(
            "resize",
            handleResize
        );

        window.removeEventListener(
            "pagehide",
            saveState
        );

        saveState();
    };
}