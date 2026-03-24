// import React from "react";
// import { TouchableOpacity, Text, StyleSheet } from "react-native";
// import useGameStore from "../store/gameStore";

// type Props = {
//   index: number;
// };

// export default function Square({ index }: Props) {
//   const board = useGameStore((state) => state.board);
//   const playMove = useGameStore((state) => state.playMove);

//   const value = board[index];

//   return (
//     <TouchableOpacity style={styles.square} onPress={() => playMove(index)}>
//       <Text
//         style={[
//           styles.squareText,
//           value === "X" && styles.xText,
//           value === "O" && styles.oText
//         ]}
//       >
//         {value}
//       </Text>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   square: {
//     width: 90,
//     height: 90,
//     margin:6,
//     borderRadius: 12,
//     borderColor: "#1e1b4b",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#4c1d95",
//     shadowColor: "#22d3ee",
//     shadowOpacity: 0.6,
//     shadowRadius: 10,
//   },

//   squareText: {
//     fontSize: 44,
//     fontWeight: "bold",
//   },

//   xText: {
//     color: "#22d3ee",
//     textShadowColor: "#22d3ee",
//     textShadowOffset: { width: 0, height: 0 },
//     textShadowRadius: 12,
//   },

//   oText: {
//     color: "#fb7185",
//     textShadowColor: "#fb7185",
//     textShadowOffset: { width: 0, height: 0 },
//     textShadowRadius: 12,
//   },
// });
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import useGameStore from "../store/gameStore";

type Props = {
  index: number;
};

export default function Square({ index }: Props) {
  const board = useGameStore((state) => state.board);
  const playMove = useGameStore((state) => state.playMove);

  const value = board[index];

  return (
    <TouchableOpacity style={styles.square} onPress={() => playMove(index)}>
      <Text
        style={[
          styles.text,
          value === "X" && styles.xText,
          value === "O" && styles.oText,
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  square: {
    width: 90,
    height: 90,
    margin: 8,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#5b21b6",

    shadowColor: "#22d3ee",
    shadowOpacity: 0.9,
    shadowRadius: 12,

    elevation: 10,
  },

  text: {
    fontSize: 40,
    fontWeight: "bold",
  },

  xText: {
    color: "#22d3ee",
    textShadowColor: "#22d3ee",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },

  oText: {
    color: "#fb7185",
    textShadowColor: "#fb7185",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
});