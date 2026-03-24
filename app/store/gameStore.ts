// // // Import create function from Zustand to create a global store
// // import { create } from "zustand";
// // // import { getAIMove } from "../utils/openai";    
// // // Import winner checking logic from utils folder
// // import checkWinner from "../utils/checkwinner";


// // // Define TypeScript type for the game state
// // type GameState = {

// //   // board will store 9 positions of Tic Tac Toe
// //   // each position can be "X", "O", or null
// //   board: (string | null)[];

// //   // stores current player ("X" or "O")
// //   player: string;

// //   // stores the winner if someone wins otherwise null
// //   winner: string | null;

// //   // function to play a move when user clicks a square
// //   playMove: (index: number) => void;

// //   // function to reset the game
// //   resetGame: () => void;
// // };


// // // Create Zustand store
// // const useGameStore = create<GameState>((set, get) => ({

// //     // Initial board state (9 empty squares)
// //     board: Array(9).fill(null),

// //     // First player will be X
// //     player: "X",

// //     // Initially no winner
// //     winner: null,


// // // Function to handle player move
// // playMove: (index: number): void => {

// //         // Get current board, player, and winner from store
// //         const { board, player, winner } = get();

// //         // If square already filled OR winner already decided → do nothing
// //         if (board[index] || winner) return;

// //         // Create a copy of board (important because state should not mutate directly)
// //         const newBoard: (string | null)[] = [...board];

// //         // Place current player symbol in clicked square
// //         newBoard[index] = player;

// //         // Check if this move created a winner
// //         const gameWinner: string | null = checkWinner(newBoard);

// //         // Update store state
// //         set({

// //                 // Update board with new move
// //                 board: newBoard,

// //                 // Switch player (X → O or O → X)
// //                 player: player === "X" ? "O" : "X",

// //                 // Save winner if someone won
// //                 winner: gameWinner,
// //         } as GameState);
// // },

// //     // Function to reset the game
// //     resetGame: (): void =>

// //         // Reset all values to initial state
// //         set({

// //             // Empty board again
// //             board: Array(9).fill(null),

// //             // Start again with player X
// //             player: "X",

// //             // Remove winner
// //             winner: null,
// //         } as GameState),
// // }));


// // // Export store so components can use it
// // export default useGameStore;
// // Import create function from Zustand to create a global store
// // import { create } from "zustand";

// // // Import winner checking logic
// // import checkWinner from "../utils/checkwinner";

// // type GameState = {

// //   board: (string | null)[];

// //   currentPlayer: "X" | "O";

// //   winner: string | null;

// //   playerSymbol: "X" | "O" | null;

// //   playMove: (index: number) => void;

// //   resetGame: () => void;

// //   setPlayerSymbol: (symbol: "X" | "O") => void;

// // };

// // const useGameStore = create<GameState>((set, get) => ({

// //   board: Array(9).fill(null),

// //   currentPlayer: "X",

// //   winner: null,

// //   playerSymbol: null,


// //   setPlayerSymbol: (symbol) => {

// //     set({
// //       playerSymbol: symbol,
// //       board: Array(9).fill(null),
// //       winner: null,
// //       currentPlayer: symbol
// //     });

// //   },


// //   playMove: (index) => {

// //     const { board, currentPlayer, winner } = get();

// //     if (board[index] || winner) return;

// //     const newBoard = [...board];

// //     // newBoard[index] = currentPlayer;
// //     newBoard[index] = currentPlayer;

// //     const gameWinner = checkWinner(newBoard);

// //     set({
// //       board: newBoard,
// //       currentPlayer: currentPlayer === "X" ? "O" : "X",
// //       winner: gameWinner
// //     });

// //   },


// //   resetGame: () => {

// //     set({
// //       board: Array(9).fill(null),
// //       currentPlayer: "X",
// //       winner: null,
// //       playerSymbol: null,
// //     });

// //   }

// // }));

// // export default useGameStore;


// Import create function from Zustand to create a global store
import { create } from "zustand";

// Import winner checking logic
import checkWinner from "../utils/checkwinner";

// Define TypeScript type for the game state
type GameState = {

  // board will store 9 positions
  board: (string | null)[];

  // current turn
  currentPlayer: "X" | "O";

  // winner
  winner: string | null;

  // NEW: player symbol selection
  playerSymbol: "X" | "O" | null;

  // NEW: player names
  playerX: string;
  playerO: string;

  // play move
  playMove: (index: number) => void;

  // reset game
  resetGame: () => void;

  // NEW: set player symbol
  setPlayerSymbol: (symbol: "X" | "O") => void;

  // NEW: set player names
  setPlayers: (p1: string, p2: string) => void;
};


// Create Zustand store
const useGameStore = create<GameState>((set, get) => ({

  // board initial state
  board: Array(9).fill(null),

  // first turn
  currentPlayer: "X",

  // winner
  winner: null,

  // NEW: symbol initially not selected
  playerSymbol: null,

  // NEW: player names
  playerX: "",
  playerO: "",


  // NEW: store player names
  setPlayers: (p1, p2) => {
    set({
      playerX: p1,
      playerO: p2,
    });
  },


  // NEW: store selected symbol
  setPlayerSymbol: (symbol) => {

    set({
      playerSymbol: symbol,
      currentPlayer: symbol, // start game with selected symbol
      board: Array(9).fill(null),
      winner: null
    });

  },


  // play move function
  playMove: (index) => {

    const { board, currentPlayer, winner } = get();

    // prevent override or playing after win
    if (board[index] || winner) return;

    const newBoard = [...board];

    // place symbol
    newBoard[index] = currentPlayer;

    // check winner
    const gameWinner = checkWinner(newBoard);

    // switch player
    set({
      board: newBoard,
      currentPlayer: currentPlayer === "X" ? "O" : "X",
      winner: gameWinner
    });

  },


  // reset game
  resetGame: () => {

    set({
      board: Array(9).fill(null),
      currentPlayer: "X",
      winner: null,
      playerSymbol: null // go back to player selection screen
    });

  }

}));

export default useGameStore;
