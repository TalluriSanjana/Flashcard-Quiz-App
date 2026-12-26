
const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    },
    {
        question: "What is Python?",
        answer: "Python is a simple and popular programming language."
    },
    {
        question: "What is an Array?",
        answer: "An array is a collection of multiple values stored in a single variable."
    }
];

let currentIndex = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const cardCount = document.getElementById("card-count");

const showAnswerBtn = document.getElementById("show-answer");
const previousBtn = document.getElementById("previous");
const nextBtn = document.getElementById("next");

function displayCard() {
    question.textContent = flashcards[currentIndex].question;
    answer.textContent = flashcards[currentIndex].answer;

    answer.classList.add("hidden");
    showAnswerBtn.textContent = "Show Answer";

    cardCount.textContent =
        `Card ${currentIndex + 1} of ${flashcards.length}`;

    previousBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === flashcards.length - 1;
}

showAnswerBtn.addEventListener("click", function () {
    answer.classList.toggle("hidden");

    if (answer.classList.contains("hidden")) {
        showAnswerBtn.textContent = "Show Answer";
    } else {
        showAnswerBtn.textContent = "Hide Answer";
    }
});

nextBtn.addEventListener("click", function () {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * flashcards.length);
    } while (flashcards.length > 1 && randomIndex === currentIndex);

    currentIndex = randomIndex;
    displayCard();
});

previousBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
});

displayCard();
const addCardBtn = document.getElementById("add-card");

addCardBtn.addEventListener("click", function () {
    const newQuestion = document.getElementById("new-question").value.trim();
    const newAnswer = document.getElementById("new-answer").value.trim();
    const message = document.getElementById("message");

    if (newQuestion === "" || newAnswer === "") {
        message.textContent = "Please enter both question and answer!";
        message.style.color = "red";
        return;
    }

    flashcards.push({
        question: newQuestion,
        answer: newAnswer
    });

    document.getElementById("new-question").value = "";
    document.getElementById("new-answer").value = "";

    currentIndex = flashcards.length - 1;
    displayCard();

    message.textContent = "Flashcard added successfully!";
    message.style.color = "green";
});
const deleteCardBtn = document.getElementById("delete-card");

deleteCardBtn.addEventListener("click", function () {
    const message = document.getElementById("message");

    if (flashcards.length === 1) {
        message.textContent = "At least one flashcard is required!";
        message.style.color = "red";
        return;
    }

    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length) {
        currentIndex = flashcards.length - 1;
    }

    displayCard();

    message.textContent = "Flashcard deleted successfully!";
    message.style.color = "green";
});
const shuffleBtn = document.getElementById("shuffle");

shuffleBtn.addEventListener("click", function () {
    for (let i = flashcards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [flashcards[i], flashcards[j]] =
        [flashcards[j], flashcards[i]];
    }

    currentIndex = 0;
    displayCard();

    const message = document.getElementById("message");
    message.textContent = "Flashcards shuffled successfully!";
    message.style.color = "green";
});
const searchBtn = document.getElementById("search-card");

searchBtn.addEventListener("click", function () {
    const searchValue = document
        .getElementById("search-question")
        .value.trim().toLowerCase();

    const searchMessage = document.getElementById("search-message");

    const foundIndex = flashcards.findIndex(function (card) {
        return card.question.toLowerCase().includes(searchValue);
    });

    if (searchValue === "") {
        searchMessage.textContent = "Please enter a question!";
        return;
    }

    if (foundIndex === -1) {
        searchMessage.textContent = "Flashcard not found!";
    } else {
        currentIndex = foundIndex;
        displayCard();
        searchMessage.textContent = "Flashcard found!";
    }
});
const resetBtn = document.getElementById("reset");

resetBtn.addEventListener("click", function () {
    currentIndex = 0;

    document.getElementById("answer").classList.add("hidden");

    document.getElementById("search-question").value = "";
    document.getElementById("search-message").textContent = "";
    document.getElementById("message").textContent = "";

    displayCard();
});
let score = 0;

const correctBtn = document.getElementById("correct-answer");

correctBtn.addEventListener("click", function () {
    score++;

    document.getElementById("score").textContent = score;

    document.getElementById("answer").classList.add("hidden");

    document.getElementById("message").textContent =
        "Great! Correct answer counted.";

});
const resetScoreBtn = document.getElementById("reset-score");

resetScoreBtn.addEventListener("click", function () {
    score = 0;

    document.getElementById("score").textContent = score;

    document.getElementById("message").textContent =
        "Score reset successfully!";
});