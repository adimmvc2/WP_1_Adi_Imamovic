
function initQuiz() {
    const questions = [
        {
            question: "Šta označava skraćenica HTML?",
            answers: [
                "HyperText Markup Language",
                "HighText Machine Language",
                "Hyper Transfer Main Language",
                "Home Tool Markup Language"
            ],
            correct: 0
        },
        {
            question: "Koja tehnologija se koristi za stilizaciju web stranice?",
            answers: [
                "HTML",
                "CSS",
                "SQL",
                "Git"
            ],
            correct: 1
        },
        {
            question: "Koji HTML element se koristi za kreiranje linka?",
            answers: [
                "<link>",
                "<href>",
                "<a>",
                "<url>"
            ],
            correct: 2
        },
        {
            question: "Koja JavaScript metoda pronalazi element prema njegovom ID-u?",
            answers: [
                "getElementByClass()",
                "findElement()",
                "getElement()",
                "getElementById()"
            ],
            correct: 3
        },
        {
            question: "Koja CSS osobina mijenja boju pozadine?",
            answers: [
                "background-color",
                "font-color",
                "text-color",
                "border-color"
            ],
            correct: 0
        },
        {
            question: "Koji HTML element se koristi za prikaz slike?",
            answers: [
                "<picture-src>",
                "<img>",
                "<image>",
                "<src>"
            ],
            correct: 1
        },
        {
            question: "Koja metoda se koristi za dodavanje događaja u JavaScriptu?",
            answers: [
                "addEvent()",
                "setEvent()",
                "addEventListener()",
                "createEventListener()"
            ],
            correct: 2
        },
        {
            question: "Koja Git naredba šalje lokalne commitove na udaljeni repozitorij?",
            answers: [
                "git add",
                "git status",
                "git clone",
                "git push"
            ],
            correct: 3
        },
        {
            question: "Koja CSS vrijednost omogućava korištenje Flexbox rasporeda?",
            answers: [
                "display: flex",
                "position: flex",
                "layout: flex",
                "align: flex"
            ],
            correct: 0
        },
        {
            question: "Koja JavaScript metoda dodaje element na kraj niza?",
            answers: [
                "pop()",
                "push()",
                "shift()",
                "slice()"
            ],
            correct: 1
        }
    ];

    const questionElement =
        document.getElementById("quiz-question");

    const answersElement =
        document.getElementById("quiz-answers");

    const progressElement =
        document.getElementById("quiz-progress");

    const progressBar =
        document.getElementById("quiz-progress-bar");

    const scoreElement =
        document.getElementById("quiz-score");

    const feedbackElement =
        document.getElementById("quiz-feedback");

    const nextButton =
        document.getElementById("quiz-next");

    const restartButton =
        document.getElementById("quiz-restart");

    const playAgainButton =
        document.getElementById("quiz-play-again");

    const gameElement =
        document.getElementById("quiz-game");

    const resultElement =
        document.getElementById("quiz-result");

    const percentageElement =
        document.getElementById("quiz-percentage");

    const finalScoreElement =
        document.getElementById("quiz-final-score");

    const resultMessage =
        document.getElementById("quiz-result-message");

    let shuffledQuestions = [];
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    // Nasumicni redoslijed elemenata

    function shuffleArray(array) {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            const temp = shuffled[i];
            shuffled[i] = shuffled[j];
            shuffled[j] = temp;
        }

        return shuffled;
    }

    // Pokretanje kviza

    function startQuiz() {
        shuffledQuestions = shuffleArray(questions);

        currentQuestion = 0;
        score = 0;
        answered = false;

        gameElement.hidden = false;
        resultElement.hidden = true;

        scoreElement.textContent = "Bodovi: 0";

        showQuestion();
    }

    // Prikaz trenutnog pitanja

    function showQuestion() {
        answered = false;

        const question = shuffledQuestions[currentQuestion];

        questionElement.textContent = question.question;

        answersElement.innerHTML = "";

        feedbackElement.textContent = "";
        feedbackElement.className = "";

        nextButton.disabled = true;

        progressElement.textContent =
            "Pitanje " + (currentQuestion + 1) +
            " / " + shuffledQuestions.length;

        progressBar.style.width =
            (currentQuestion / shuffledQuestions.length * 100) + "%";

        if (currentQuestion === shuffledQuestions.length - 1) {
            nextButton.textContent = "Prikaži rezultat";
        } else {
            nextButton.textContent = "Sljedeće pitanje";
        }

        const answers = question.answers.map(
            function (answer, index) {
                return {
                    text: answer,
                    correct: index === question.correct
                };
            }
        );

        const shuffledAnswers = shuffleArray(answers);

        shuffledAnswers.forEach(function (answer, index) {
            const button = document.createElement("button");

            button.classList.add("quiz-answer");

            button.textContent =
                String.fromCharCode(65 + index) +
                ") " + answer.text;

            button.dataset.correct = answer.correct;

            button.addEventListener("click", function () {
                selectAnswer(button, answer.correct);
            });

            answersElement.appendChild(button);
        });
    }

    // Provjera odgovora

    function selectAnswer(selectedButton, isCorrect) {
        if (answered) {
            return;
        }

        answered = true;

        const answerButtons =
            answersElement.querySelectorAll(".quiz-answer");

        answerButtons.forEach(function (button) {
            button.disabled = true;

            if (button.dataset.correct === "true") {
                button.classList.add("correct");
            }
        });

        if (isCorrect) {
            score++;

            feedbackElement.textContent = "Tačan odgovor!";

            feedbackElement.className = "correct-feedback";
        } else {
            selectedButton.classList.add("incorrect");

            feedbackElement.textContent =
                "Netačan odgovor. Tačan odgovor je označen zelenom bojom.";

            feedbackElement.className = "incorrect-feedback";
        }

        scoreElement.textContent = "Bodovi: " + score;

        progressBar.style.width =
            ((currentQuestion + 1) /
            shuffledQuestions.length * 100) + "%";

        nextButton.disabled = false;
    }

    // Sljedece pitanje

    function nextQuestion() {
        if (!answered) {
            return;
        }

        currentQuestion++;

        if (currentQuestion < shuffledQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }

    // Prikaz konacnog rezultata

    function showResult() {
        gameElement.hidden = true;
        resultElement.hidden = false;

        const total = shuffledQuestions.length;

        const percentage = Math.round(score / total * 100);

        percentageElement.textContent = percentage + "%";

        finalScoreElement.textContent =
            "Tačnih odgovora: " + score + " / " + total;

        progressElement.textContent = "Kviz završen";

        progressBar.style.width = "100%";

        if (percentage === 100) {
            resultMessage.textContent =
                "Odlično! Tačno ste odgovorili na sva pitanja.";
        } else if (percentage >= 80) {
            resultMessage.textContent =
                "Vrlo dobar rezultat! Odlično poznajete web programiranje.";
        } else if (percentage >= 60) {
            resultMessage.textContent =
                "Dobar rezultat! Nastavite vježbati.";
        } else if (percentage >= 40) {
            resultMessage.textContent =
                "Solidan pokušaj. Ponovite gradivo i pokušajte ponovo.";
        } else {
            resultMessage.textContent =
                "Potrebno je još vježbe. Pokušajte ponovo.";
        }
    }

    nextButton.addEventListener("click", nextQuestion);

    restartButton.addEventListener("click", startQuiz);

    playAgainButton.addEventListener("click", startQuiz);

    startQuiz();
}
