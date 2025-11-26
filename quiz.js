function checkAnswer ()
{
  const correctAnswer = "4"; // The correct answer.

  // Get the user's selected answer
  const selectedOption = document.querySelector( 'input[name="quiz"]:checked' );

  // If the user didn't pick anything
  if ( !selectedOption )
  {
    document.getElementById( "feedback" ).textContent = "Please select an answer.";
    return;
  }

  // Store the value the user selected
  const userAnswer = selectedOption.value;

  // 3. Compare user's answer to correct answer
  if ( userAnswer === correctAnswer )
  {
    document.getElementById( "feedback" ).textContent = "Correct! Well done.";
  } else
  {
    document.getElementById( "feedback" ).textContent = "That's incorrect. Try again!";
  }
}

// 4. Add event listener to button
document.getElementById( "submit-answer" ).addEventListener( "click", checkAnswer );