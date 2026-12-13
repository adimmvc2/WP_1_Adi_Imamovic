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

    const fishTypes = {
        goldfish: {
            emoji: "🐠",
            size: 42,
            minSpeed: 0.7,
            maxSpeed: 1.4
        },
        tropical: {
            emoji: "🐟",
            size: 44,
            minSpeed: 0.8,
            maxSpeed: 1.6
        },
        puffer: {
            emoji: "🐡",
            size: 48,
            minSpeed: 0.6,
            maxSpeed: 1.1
        }
    };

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

    let fishList = [];
    let decorationList = [];
    let foodList = [];
    let bubbleList = [];

    let fishMap = new Map();
    let decorationMap = new Map();

    let animationId = null;
    let nextId = 1;
    let isDestroyed = false;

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

    function generateId() {
        const id = nextId;
        nextId++;
        return id;
    }

    function updateStats() {
        fishCountElement.textContent = fishList.length;
        decorationCountElement.textContent = decorationList.length;
        foodCountElement.textContent = foodList.length;
    }

    function saveState() {
        try {
            const data = {
                nextId: nextId,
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
                decorationList: decorationList.map(function (item) {
                    return {
                        id: item.id,
                        type: item.type,
                        x: item.x
                    };
                })
            };

            localStorage.setItem(storageKey, JSON.stringify(data));
        } catch (error) {
            console.error(error);
        }
    }

    function loadState() {
        try {
            const saved = localStorage.getItem(storageKey);

            if (!saved) {
                return;
            }

            const data = JSON.parse(saved);

            if (data && Array.isArray(data.fishList)) {
                fishList = data.fishList.filter(function (fish) {
                    return fish &&
                        typeof fish.id === "number" &&
                        Object.hasOwn(fishTypes, fish.type);
                }).map(function (fish) {
                    return {
                        id: fish.id,
                        type: fish.type,
                        x: fish.x,
                        y: fish.y,
                        direction: fish.direction === -1 ? -1 : 1,
                        speed: typeof fish.speed === "number" ? fish.speed : 1,
                        wobble: typeof fish.wobble === "number" ? fish.wobble : Math.random() * Math.PI * 2
                    };
                });
            }

            if (data && Array.isArray(data.decorationList)) {
                decorationList = data.decorationList.filter(function (item) {
                    return item &&
                        typeof item.id === "number" &&
                        Object.hasOwn(decorationTypes, item.type);
                }).map(function (item) {
                    return {
                        id: item.id,
                        type: item.type,
                        x: item.x
                    };
                });
            }

            if (data && typeof data.nextId === "number") {
                nextId = data.nextId;
            } else {
                nextId = 1;
            }

            const maxExistingId = Math.max(
                0,
                ...fishList.map(function (fish) { return fish.id; }),
                ...decorationList.map(function (item) { return item.id; })
            );

            nextId = Math.max(nextId, maxExistingId + 1);

        } catch (error) {
            console.error(error);
            fishList = [];
            decorationList = [];
            nextId = 1;
        }
    }

    function randomFishY() {
        const maxY = getTankHeight() - 130;
        return clamp(40 + Math.random() * (maxY - 40), 40, maxY);
    }

    function createFishObject(type) {
        const config = fishTypes[type];

        return {
            id: generateId(),
            type: type,
            x: Math.random() * Math.max(60, getTankWidth() - 120),
            y: randomFishY(),
            direction: Math.random() > 0.5 ? 1 : -1,
            speed: config.minSpeed + Math.random() * (config.maxSpeed - config.minSpeed),
            wobble: Math.random() * Math.PI * 2
        };
    }

    function createDecorationObject(type) {
        return {
            id: generateId(),
            type: type,
            x: Math.random() * Math.max(60, getTankWidth() - 80)
        };
    }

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
        saveState();
        showStatus("Riba je uklonjena iz akvarijuma.");
    }

    function removeDecoration(id) {
        decorationList = decorationList.filter(function (item) {
            return item.id !== id;
        });

        const element = decorationMap.get(id);

        if (element) {
            element.remove();
            decorationMap.delete(id);
        }

        updateStats();
        saveState();
        showStatus("Ukras je uklonjen iz akvarijuma.");
    }

    function renderFish() {
        fishLayer.innerHTML = "";
        fishMap = new Map();

        fishList.forEach(function (fish) {
            const config = fishTypes[fish.type];

            const element = document.createElement("div");

            element.classList.add("aq-fish");
            element.textContent = config.emoji;
            element.style.fontSize = config.size + "px";
            element.title = "Klikni za uklanjanje ribe";

            element.addEventListener("click", function () {
                removeFish(fish.id);
            });

            fishLayer.appendChild(element);
            fishMap.set(fish.id, element);
        });
    }

    function renderDecorations() {
        decorationLayer.innerHTML = "";
        decorationMap = new Map();

        decorationList.forEach(function (item) {
            const config = decorationTypes[item.type];

            const element = document.createElement("div");

            element.classList.add("aq-decoration");
            element.textContent = config.emoji;
            element.style.fontSize = config.size + "px";
            element.title = "Klikni za uklanjanje ukrasa";

            element.addEventListener("click", function () {
                removeDecoration(item.id);
            });

            decorationLayer.appendChild(element);
            decorationMap.set(item.id, element);
        });
    }

    function renderScene() {
        renderFish();
        renderDecorations();
        updateStats();
        positionDecorations();
        positionFish();
    }

    function positionFish() {
        fishList.forEach(function (fish) {
            const config = fishTypes[fish.type];
            const element = fishMap.get(fish.id);

            if (!element) {
                return;
            }

            const flip = fish.direction === 1 ? 1 : -1;

            element.style.transform =
                "translate(" + fish.x + "px, " + fish.y + "px) scaleX(" + flip + ")";
            element.style.width = config.size + "px";
            element.style.height = config.size + "px";
        });
    }

    function positionDecorations() {
        decorationList.forEach(function (item) {
            const config = decorationTypes[item.type];
            const element = decorationMap.get(item.id);

            if (!element) {
                return;
            }

            const x = clamp(item.x, 10, getTankWidth() - config.size - 10);

            item.x = x;

            element.style.left = x + "px";
        });
    }

    function addFish() {
        const type = fishTypeSelect.value;

        if (!Object.hasOwn(fishTypes, type)) {
            return;
        }

        if (fishList.length >= 15) {
            showStatus("Maksimalan broj riba u akvarijumu je 15.");
            return;
        }

        fishList.push(createFishObject(type));

        renderFish();
        positionFish();
        updateStats();
        saveState();

        showStatus("Nova riba je dodana u akvarijum.");
    }

    function addDecoration() {
        const type = decorationTypeSelect.value;

        if (!Object.hasOwn(decorationTypes, type)) {
            return;
        }

        if (decorationList.length >= 12) {
            showStatus("Maksimalan broj ukrasa u akvarijumu je 12.");
            return;
        }

        decorationList.push(createDecorationObject(type));

        renderDecorations();
        positionDecorations();
        updateStats();
        saveState();

        showStatus("Novi ukras je dodan u akvarijum.");
    }

    function feedFish() {
        if (fishList.length === 0) {
            showStatus("Prvo dodajte barem jednu ribu.");
            return;
        }

        const pellets = Math.min(8, fishList.length + 2);

        for (let i = 0; i < pellets; i++) {
            const pellet = document.createElement("div");

            pellet.classList.add("aq-food");

            const item = {
                x: 20 + Math.random() * Math.max(20, getTankWidth() - 40),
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

    function createBubbleBurst() {
        const count = 12 + Math.floor(Math.random() * 6);

        for (let i = 0; i < count; i++) {
            const bubble = document.createElement("div");

            bubble.classList.add("aq-bubble");

            const size = 8 + Math.random() * 16;

            const item = {
                x: 15 + Math.random() * Math.max(20, getTankWidth() - 30),
                y: getTankHeight() - 60 - Math.random() * 20,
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

        fishLayer.innerHTML = "";
        decorationLayer.innerHTML = "";
        foodLayer.innerHTML = "";
        bubbleLayer.innerHTML = "";

        updateStats();
        saveState();

        showStatus("Akvarijum je očišćen.");
    }

    function updateFishMovement() {
        const width = getTankWidth();
        const height = getTankHeight();

        fishList.forEach(function (fish) {
            const config = fishTypes[fish.type];
            const maxX = Math.max(10, width - config.size - 15);
            const maxY = Math.max(35, height - 120);

            fish.x += fish.speed * fish.direction;
            fish.wobble += 0.04;
            fish.y += Math.sin(fish.wobble) * 0.35;

            if (fish.x <= 5) {
                fish.x = 5;
                fish.direction = 1;
            }

            if (fish.x >= maxX) {
                fish.x = maxX;
                fish.direction = -1;
            }

            fish.y = clamp(fish.y, 35, maxY);
        });

        positionFish();
    }

    function updateFoodMovement() {
        foodList = foodList.filter(function (item) {
            item.y += item.speed;

            if (item.element) {
                item.element.style.top = item.y + "px";
            }

            if (item.y > getTankHeight() - 55) {
                if (item.element) {
                    item.element.remove();
                }
                return false;
            }

            return true;
        });

        updateStats();
    }

    function updateBubbleMovement() {
        bubbleList = bubbleList.filter(function (item) {
            item.y -= item.speed;
            item.x += item.drift;

            if (item.element) {
                item.element.style.top = item.y + "px";
                item.element.style.left = item.x + "px";
            }

            if (item.y < -25) {
                if (item.element) {
                    item.element.remove();
                }
                return false;
            }

            return true;
        });
    }

    function animationLoop() {
        if (isDestroyed) {
            return;
        }

        updateFishMovement();
        updateFoodMovement();
        updateBubbleMovement();

        animationId = requestAnimationFrame(animationLoop);
    }

    async function exportAquarium(format) {
        pngButton.disabled = true;
        pdfButton.disabled = true;

        try {
            if (format === "png") {
                await exportPNG(tank, "akvarijum");
            } else {
                await exportPDF(tank, "akvarijum");
            }
        } finally {
            pngButton.disabled = false;
            pdfButton.disabled = false;
        }
    }

    function handleResize() {
        positionDecorations();

        fishList.forEach(function (fish) {
            const config = fishTypes[fish.type];
            fish.x = clamp(fish.x, 5, Math.max(5, getTankWidth() - config.size - 15));
            fish.y = clamp(fish.y, 35, Math.max(35, getTankHeight() - 120));
        });

        positionFish();
    }

    addFishButton.addEventListener("click", addFish);
    addDecorationButton.addEventListener("click", addDecoration);
    feedButton.addEventListener("click", feedFish);
    bubblesButton.addEventListener("click", createBubbleBurst);
    clearButton.addEventListener("click", clearAquarium);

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

    loadState();
    renderScene();

    if (fishList.length === 0 && decorationList.length === 0) {
        showStatus("Akvarijum je spreman. Dodajte ribu ili ukras.");
    } else {
        showStatus("Sačuvani akvarijum je učitan.");
    }

    animationLoop();

    window.destroyAquarium = function () {
        isDestroyed = true;

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
        }

        window.removeEventListener("resize", handleResize);

        saveState();
    };
}