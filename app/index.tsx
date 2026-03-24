// // // // // import { Text, View } from "react-native";

// // // // // export default function Index() {
// // // // //   return (
// // // // //     <View
// // // // //       style={{
// // // // //         flex: 1,
// // // // //         justifyContent: "center",
// // // // //         alignItems: "center",
// // // // //       }}
// // // // //     >
// // // // //       <Text>Edit app/index.tsx to edit this screen.</Text>
// // // // //     </View>
// // // // //   );
// // // // // }
// // // // import React from "react";
// // // // import { View, Text, StyleSheet, Button } from "react-native";
// // // // import Board from "./components/Broad";
// // // // import useGameStore from "./store/gameStore";

// // // // export default function Index() {
// // // //   // Zustand state
// // // //   const player = useGameStore((state) => state.player);
// // // //   const winner = useGameStore((state) => state.winner);
// // // //   const resetGame = useGameStore((state) => state.resetGame);

// // // //   return (
// // // //     <View style={styles.container}>
// // // //       <Text style={styles.title}>Tic Tac Toe</Text>

// // // //       {/* Show player turn or winner */}
// // // //       {winner ? (
// // // //         <Text style={styles.status}>Winner: {winner}</Text>
// // // //       ) : (
// // // //         <Text style={styles.status}>Turn: {player}</Text>
// // // //       )}

// // // //       {/* Game Board */}
// // // //       <Board />

// // // //       {/* Restart Button */}
// // // //       <Button title="Restart Game" onPress={resetGame} />
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   container: {
// // // //     flex: 1,
// // // //     justifyContent: "center",
// // // //     alignItems: "center",
// // // //     backgroundColor: "#df94ac",
// // // //   },

// // // //   title: {
// // // //     fontSize: 32,
// // // //     fontWeight: "bold",
// // // //     marginBottom: 20,
// // // //     fontStyle: "italic",
// // // //     color: "#4c1d95",
// // // //     textShadowColor: "#4c1d95",
// // // //     textShadowOffset: { width: 0, height: 0 },
// // // //     textShadowRadius: 10,
// // // //   },

// // // //   status: {
// // // //     fontSize: 20,
// // // //     marginBottom: 20,
// // // //     color: "#9333ea",
// // // //     textShadowColor: "#9333ea",
// // // //     textShadowOffset: { width: 0, height: 0 },
// // // //     textShadowRadius: 8,
// // // //   },
// // // // });
// // // import React from "react";
// // // import { View, Text, StyleSheet, Pressable } from "react-native";
// // // import { LinearGradient } from "expo-linear-gradient";
// // // import Board from "./components/Broad";
// // // import useGameStore from "./store/gameStore";

// // // export default function Index() {

// // //   const player = useGameStore((state) => state.player);
// // //   const winner = useGameStore((state) => state.winner);
// // //   const resetGame = useGameStore((state) => state.resetGame);

// // //   return (

// // //     <LinearGradient
// // //       colors={["#0f0c29", "#302b63", "#24243e"]}
// // //       style={styles.container}
// // //     >

// // //       <Text style={styles.title}>Tic Tac Toe</Text>

// // //       {winner ? (
// // //         <Text style={styles.status}>Winner: {winner}</Text>
// // //       ) : (
// // //         <Text style={styles.status}>Turn: {player}</Text>
// // //       )}

// // //       <Board />

// // //       <Pressable style={styles.button} onPress={resetGame}>
// // //         <Text style={styles.buttonText}>RESTART GAME</Text>
// // //       </Pressable>

// // //     </LinearGradient>
// // //   );
// // // }

// // // const styles = StyleSheet.create({

// // //   container: {
// // //     flex: 1,
// // //     justifyContent: "center",
// // //     alignItems: "center",
// // //   },

// // //   title: {
// // //     fontSize: 40,
// // //     fontWeight: "bold",
// // //     color: "#22d3ee",

// // //     textShadowColor: "#22d3ee",
// // //     textShadowOffset: { width: 0, height: 0 },
// // //     textShadowRadius: 15,

// // //     marginBottom: 10,
// // //   },

// // //   status: {
// // //     fontSize: 20,
// // //     color: "#fb7185",
// // //     marginBottom: 30,
// // //   },

// // //   button: {
// // //     marginTop: 30,
// // //     borderWidth: 2,
// // //     borderColor: "#22d3ee",
// // //     paddingVertical: 12,
// // //     paddingHorizontal: 30,
// // //     borderRadius: 8,

// // //     shadowColor: "#22d3ee",
// // //     shadowOpacity: 1,
// // //     shadowRadius: 10,
// // //   },

// // //   buttonText: {
// // //     color: "#22d3ee",
// // //     fontSize: 16,
// // //     fontWeight: "bold",
// // //   }

// // // });
// // import React from "react";
// // import { View, Text, StyleSheet, Pressable } from "react-native";
// // import { LinearGradient } from "expo-linear-gradient";
// // import Board from "./components/Broad";
// // import useGameStore from "./store/gameStore";

// // export default function Index() {

// //   const player = useGameStore((state) => state.currentPlayer);
// //   const winner = useGameStore((state) => state.winner);
// //   const resetGame = useGameStore((state) => state.resetGame);

// //   const playerSymbol = useGameStore((state) => state.playerSymbol);
// //   const setPlayerSymbol = useGameStore((state) => state.setPlayerSymbol);

// //   return (

// //     <LinearGradient
// //       colors={["#0f0c29", "#302b63", "#24243e"]}
// //       style={styles.container}
// //     >

// //       <Text style={styles.title}>Tic Tac Toe</Text>

// //       {!playerSymbol ? (

// //         <>
// //           <Text style={styles.status}>Choose Your Symbol</Text>

// //           <Pressable style={styles.button} onPress={() => setPlayerSymbol("X")}>
// //             <Text style={styles.buttonText}>Play as X</Text>
// //           </Pressable>

// //           <Pressable style={styles.button} onPress={() => setPlayerSymbol("O")}>
// //             <Text style={styles.buttonText}>Play as O</Text>
// //           </Pressable>
// //         </>

// //       ) : (

// //         <>
// //           {winner ? (
// //             <Text style={styles.status}>Winner: {winner}</Text>
// //           ) : (
// //             <Text style={styles.status}>Turn: {player}</Text>
// //           )}

// //           <Board />

// //           <Pressable style={styles.button} onPress={resetGame}>
// //             <Text style={styles.buttonText}>RESTART GAME</Text>
// //           </Pressable>
// //         </>

// //       )}

// //     </LinearGradient>
// //   );
// // }

// // const styles = StyleSheet.create({

// //   container: {
// //     flex: 1,
// //     justifyContent: "center",
// //     alignItems: "center",
// //   },

// //   title: {
// //     fontSize: 40,
// //     fontWeight: "bold",
// //     color: "#22d3ee",

// //     textShadowColor: "#22d3ee",
// //     textShadowOffset: { width: 0, height: 0 },
// //     textShadowRadius: 15,

// //     marginBottom: 10,
// //   },

// //   status: {
// //     fontSize: 20,
// //     color: "#fb7185",
// //     marginBottom: 30,
// //   },

// //   button: {
// //     marginTop: 20,
// //     borderWidth: 2,
// //     borderColor: "#22d3ee",
// //     paddingVertical: 12,
// //     paddingHorizontal: 30,
// //     borderRadius: 8,

// //     shadowColor: "#22d3ee",
// //     shadowOpacity: 1,
// //     shadowRadius: 10,
// //   },

// //   buttonText: {
// //     color: "#22d3ee",
// //     fontSize: 16,
// //     fontWeight: "bold",
// //   }

// // });
// import React, { useState, useEffect } from "react";
// import { View, Text, StyleSheet, Pressable, TextInput } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import Board from "./components/Broad";
// import useGameStore from "./store/gameStore";
// import Fireworks from "./components/Fireworks";
//   // store values
//   const player = useGameStore((state) => state.currentPlayer);
//   const winner = useGameStore((state) => state.winner);
//   const resetGame = useGameStore((state) => state.resetGame);

//   // NEW: symbol selection
//   const playerSymbol = useGameStore((state) => state.playerSymbol);
//   const setPlayerSymbol = useGameStore((state) => state.setPlayerSymbol);

//   // NEW: player names
//   const setPlayers = useGameStore((state) => state.setPlayers);
//   const playerX = useGameStore((state) => state.playerX);
//   const playerO = useGameStore((state) => state.playerO);

//   // NEW: local state for inputs
//   const [name1, setName1] = useState("");
//   const [name2, setName2] = useState("");
//   const [showFireworks, setShowFireworks] = useState(false);
//   useEffect(() => { if (winner) { setShowFireworks(true); const timer = setTimeout(() => { setShowFireworks(false); }, 3000); return () => clearTimeout(timer); } }, [winner]);
//   // BEFORE GAME SCREEN (ENTER NAME + CHOOSE SYMBOL)
//   if (!playerSymbol) {
//     return (

//       <LinearGradient
//         colors={["#0f0c29", "#302b63", "#24243e"]}
//         style={styles.container}
//       >

//         <Text style={styles.title}>Enter Player Names</Text>

//         {/* Player 1 name */}
//         <TextInput
//           placeholder="Player 1 Name"
//           placeholderTextColor="#aaa"
//           style={styles.input}
//           value={name1}
//           onChangeText={setName1}
//         />

//         {/* Player 2 name */}
//         <TextInput
//           placeholder="Player 2 Name"
//           placeholderTextColor="#aaa"
//           style={styles.input}
//           value={name2}
//           onChangeText={setName2}
//         />

//         <Text style={styles.status}>Choose Your Symbol</Text>

//         {/* Choose X */}
//         <Pressable
//           style={styles.button}
//           onPress={() => {
//             setPlayers(name1, name2);
//             setPlayerSymbol("X");
//           }}
//         >
//           <Text style={styles.buttonText}>Play as X</Text>
//         </Pressable>

//         {/* Choose O */}
//         <Pressable
//           style={styles.button}
//           onPress={() => {
//             setPlayers(name1, name2);
//             setPlayerSymbol("O");
//           }}
//         >
//           <Text style={styles.buttonText}>Play as O</Text>
//         </Pressable>

//       </LinearGradient>
//     );
//   }


//   // MAIN GAME SCREEN
//   return (

//     <LinearGradient
//       colors={["#0f0c29", "#302b63", "#24243e"]}
//       style={styles.container}
//     >

//       <Text style={styles.title}>Tic Tac Toe</Text>

//       {/* Show winner name */}
//       {winner ? (
//         <Text style={styles.status}>
//           Winner: {winner === "X" ? playerX : playerO}
//         </Text>
//       ) : (
//         <Text style={styles.status}>
//           Turn: {player === "X" ? playerX : playerO}
//         </Text>
//       )}

//       <Board />

//       <Pressable style={styles.button} onPress={resetGame}>
//         <Text style={styles.buttonText}>RESTART GAME</Text>
//       </Pressable>

//     </LinearGradient>
//   );
// }


// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   title: {
//     fontSize: 40,
//     fontWeight: "bold",
//     color: "#22d3ee",
//     marginBottom: 20,
//   },

//   status: {
//     fontSize: 20,
//     color: "#fb7185",
//     marginBottom: 30,
//   },

//   input: { // NEW style for name inputs
//     width: 250,
//     borderWidth: 1,
//     borderColor: "#22d3ee",
//     borderRadius: 8,
//     padding: 10,
//     color: "white",
//     marginBottom: 15,
//   },

//   button: {
//     marginTop: 15,
//     borderWidth: 2,
//     borderColor: "#22d3ee",
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 8,
//   },

//   buttonText: {
//     color: "#22d3ee",
//     fontSize: 16,
//     fontWeight: "bold",
//   }

// });
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Pressable, TextInput } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Board from "./components/Broad";
import useGameStore from "./store/gameStore";
import Fireworks from "./components/Fireworks";

export default function Index() {

  // store values
  const player = useGameStore((state) => state.currentPlayer);
  const winner = useGameStore((state) => state.winner);
  const resetGame = useGameStore((state) => state.resetGame);

  // symbol selection
  const playerSymbol = useGameStore((state) => state.playerSymbol);
  const setPlayerSymbol = useGameStore((state) => state.setPlayerSymbol);

  // player names
  const setPlayers = useGameStore((state) => state.setPlayers);
  const playerX = useGameStore((state) => state.playerX);
  const playerO = useGameStore((state) => state.playerO);

  // local state
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [showFireworks, setShowFireworks] = useState(false);

  // 🎆 Fireworks trigger
  useEffect(() => {
    if (winner) {
      setShowFireworks(true);

      const timer = setTimeout(() => {
        setShowFireworks(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [winner]);

  // BEFORE GAME SCREEN
  if (!playerSymbol) {
    return (
      <LinearGradient
        colors={["#0f0c29", "#302b63", "#24243e"]}
        style={styles.container}
      >
        <Text style={styles.title}>Enter Player Names</Text>

        <TextInput
          placeholder="Player 1 Name"
          placeholderTextColor="#aaa"
          style={styles.input}
          value={name1}
          onChangeText={setName1}
        />

        <TextInput
          placeholder="Player 2 Name"
          placeholderTextColor="#aaa"
          style={styles.input}
          value={name2}
          onChangeText={setName2}
        />

        <Text style={styles.status}>Choose Your Symbol</Text>

        <Pressable
          style={styles.button}
          onPress={() => {
            setPlayers(name1, name2);
            setPlayerSymbol("X");
          }}
        >
          <Text style={styles.buttonText}>Play as X</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() => {
            setPlayers(name1, name2);
            setPlayerSymbol("O");
          }}
        >
          <Text style={styles.buttonText}>Play as O</Text>
        </Pressable>
      </LinearGradient>
    );
  }

  // MAIN GAME SCREEN
  return (
    <LinearGradient
      colors={["#0f0c29", "#302b63", "#24243e"]}
      style={styles.container}
    >
      <Text style={styles.title}>Tic Tac Toe</Text>

      {winner ? (
        <Text style={styles.status}>
          Winner: {winner === "X" ? playerX : playerO}
        </Text>
      ) : (
        <Text style={styles.status}>
          Turn: {player === "X" ? playerX : playerO}
        </Text>
      )}

      {/* 🎆 Fireworks */}
      {showFireworks && <Fireworks />}

      <Board />

      <Pressable style={styles.button} onPress={resetGame}>
        <Text style={styles.buttonText}>RESTART GAME</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#22d3ee",
    marginBottom: 20,
  },
  status: {
    fontSize: 20,
    color: "#fb7185",
    marginBottom: 30,
  },
  input: {
    width: 250,
    borderWidth: 1,
    borderColor: "#22d3ee",
    borderRadius: 8,
    padding: 10,
    color: "white",
    marginBottom: 15,
  },
  button: {
    marginTop: 15,
    borderWidth: 2,
    borderColor: "#22d3ee",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: "#22d3ee",
    fontSize: 16,
    fontWeight: "bold",
  },
});