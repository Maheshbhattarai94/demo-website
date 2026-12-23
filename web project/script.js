// Function to handle interactive quiz selections
function checkAnswer(isCorrect) {
    const feedbackElement = document.getElementById('quizFeedback');
    
    if (isCorrect) {
        feedbackElement.textContent = "Correct! Lumbini was listed as a UNESCO site in 1997.";
        feedbackElement.className = "quiz-feedback-msg correct-ans";
    } else {
        feedbackElement.textContent = "Try again! Hint: Look for the zone outside Kathmandu Valley.";
        feedbackElement.className = "quiz-feedback-msg wrong-ans";
    }
}