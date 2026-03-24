// Function to check if there is a winner on the board
const checkWinner = (board: (string | null)[]) => {

  // All possible winning combinations in Tic Tac Toe
  const winningPatterns = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal from top-left to bottom-right
    [2, 4, 6], // diagonal from top-right to bottom-left
  ];

  // Loop through each winning pattern
  for (let [a, b, c] of winningPatterns) {

    // Check if all three positions are equal and not null
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {

      // Return the winner ("X" or "O")
      return board[a];
    }
  }

  // If no winner found return null
  return null;
};

export default checkWinner;