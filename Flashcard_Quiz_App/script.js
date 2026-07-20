let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [];

let currentIndex = 0;

// Save Flashcard
function saveCard() {
    const question = document.getElementById("question").value.trim();
    const answer = document.getElementById("answer").value.trim();

    if (question === "" || answer === "") {
        alert("Please fill in both Question and Answer.");
        return;
    }

    flashcards.push({
        question,
        answer
    });

    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    document.getElementById("question").value = "";
    document.getElementById("answer").value = "";

    currentIndex = flashcards.length - 1;

    displayCard();
}

// Display Current Card
function displayCard() {

    const q = document.getElementById("cardQuestion");
    const a = document.getElementById("cardAnswer");
    const counter = document.getElementById("counter");
    const btn = document.getElementById("showBtn");

    if (flashcards.length === 0) {
        q.innerHTML = "No Flashcards Available";
        a.innerHTML = "";
        a.classList.add("hidden");
        btn.style.display = "none";
        counter.innerHTML = "0 / 0";
        return;
    }

    btn.style.display = "inline-block";

    q.innerHTML = flashcards[currentIndex].question;
    a.innerHTML = flashcards[currentIndex].answer;

    a.classList.add("hidden");

    btn.innerHTML = "Show Answer";

    counter.innerHTML =
        (currentIndex + 1) + " / " + flashcards.length;
}

// Show / Hide Answer
function toggleAnswer() {

    const answer = document.getElementById("cardAnswer");
    const btn = document.getElementById("showBtn");

    if (answer.classList.contains("hidden")) {

        answer.classList.remove("hidden");
        btn.innerHTML = "Hide Answer";

    } else {

        answer.classList.add("hidden");
        btn.innerHTML = "Show Answer";

    }

}

// Next Card
function nextCard() {

    if (flashcards.length === 0) return;

    currentIndex++;

    if (currentIndex >= flashcards.length)
        currentIndex = 0;

    displayCard();

}

// Previous Card
function previousCard() {

    if (flashcards.length === 0) return;

    currentIndex--;

    if (currentIndex < 0)
        currentIndex = flashcards.length - 1;

    displayCard();

}

// Delete Card
function deleteCard() {

    if (flashcards.length === 0) return;

    if (!confirm("Delete this flashcard?"))
        return;

    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length)
        currentIndex = flashcards.length - 1;

    if (currentIndex < 0)
        currentIndex = 0;

    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    displayCard();

}

// Edit Card
function editCard() {

    if (flashcards.length === 0) return;

    const newQuestion = prompt(
        "Edit Question",
        flashcards[currentIndex].question
    );

    if (newQuestion === null) return;

    const newAnswer = prompt(
        "Edit Answer",
        flashcards[currentIndex].answer
    );

    if (newAnswer === null) return;

    flashcards[currentIndex].question = newQuestion;
    flashcards[currentIndex].answer = newAnswer;

    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    displayCard();

}

// Load on Start
displayCard();