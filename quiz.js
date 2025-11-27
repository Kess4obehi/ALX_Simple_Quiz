function checkAnswer() {
    // Identify the Correct Answer:
    const correctAnswer = "4";

    // Retrieve the User’s Answer:
    const userAnswer = document.querySelector('input[name="quiz"]:checked').value;

    //Compare the User’s Answer with the Correct Answer:
    if (userAnswer === correctAnswer) {
      document.querySelector("#feedback").textContent = "Correct! Well done.";
    } else {
      document.querySelector("#feedback").textContent = "That's incorrect. Try again!";
    }
}

// Adding an Event Listener to the Submit Button:
const submitButton = document.getElementById("submit-answer");
submitButton.addEventListener("click", checkAnswer);