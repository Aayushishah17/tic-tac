// import React from "react";
// import { View, StyleSheet } from "react-native";
// import Square from "./Square";

// export default function Board() {
//   return (
//     <View style={styles.board}>
//       {Array(9)
//         .fill(null)
//         .map((_, index) => (
//           <Square key={index} index={index} />
//         ))}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   board: {
//     width: 300,
//     flexDirection: "row",
//     flexWrap: "wrap",
//   },
// });
// import React from "react";
// import { View, StyleSheet } from "react-native";
// import Square from "./Square";

// export default function Board() {
//   return (
//     <View style={styles.board}>
//       {Array(9)
//         .fill(null)
//         .map((_, index) => (
//           <Square key={index} index={index} />
//         ))}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   board: {
//     width: 320,
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "center",
//   },
// });
import React from "react";
import { View, StyleSheet } from "react-native";
import Square from "./Square";
import useGameStore from "../store/gameStore";

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6],
];

function getWinner(board:any) {
  for (let pattern of winPatterns) {
    const [a,b,c] = pattern;

    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      return pattern;
    }
  }
  return null;
}

export default function Board() {

  const board = useGameStore((state)=>state.board);

  const winnerPattern = getWinner(board);

  // const getLineStyle = () => {
  //   if(!winnerPattern) return null;

  //   const pattern = winnerPattern.join("");

  //   switch(pattern){

  //     case "012":
  //       return { top: 55 };

  //     case "345":
  //       return { top: 160 };

  //     case "678":
  //       return { top: 265 };

  //     case "036":
  //       // return { transform:[{rotate:"90deg"}], left:-110, top:160 };
  //         return { transform:[{rotate:"90deg"}], left:-80, top:160 };
  //     case "147":
  //       return { transform:[{rotate:"90deg"}], left:26, top:160 };

  //     case "258":
  //       return { transform:[{rotate:"90deg"}], left:132, top:160 };

  //     case "048":
  //       return { transform:[{rotate:"45deg"}], top:160 };

  //     case "246":
  //       return { transform:[{rotate:"-45deg"}], top:160 };

  //     default:
  //       return null;
  //   }
  // }
  const getLineStyle = () => {
  if (!winnerPattern) return null;

  const pattern = winnerPattern.join("");

  switch (pattern) {

    case "012":
      return { width: 300, height: 6, top: 55 };

    case "345":
      return { width: 300, height: 6, top: 160 };

    case "678":
      return { width: 300, height: 6, top: 265 };

    case "036":
      return { height: 300, width: 6, left: 53, top: 0 };

    case "147":
      return { height: 300, width: 6, left: 159, top: 0 };

    case "258":
      return { height: 300, width: 6, left: 265, top: 0 };

    case "048":
      return { width: 380, height: 6, top: 160, transform: [{ rotate: "45deg" }] };

    case "246":
      return { width: 380, height: 6, top: 160, transform: [{ rotate: "-45deg" }] };

    default:
      return null;
  }
};

  return (
    <View style={styles.board}>

      {Array(9).fill(null).map((_,index)=>(
        <Square key={index} index={index}/>
      ))}
{/* alignContent : center, */}

      {winnerPattern && (
        <View style={[styles.winLine, getLineStyle()]} />
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  board:{
    width:320,
    flexDirection:"row",
    flexWrap:"wrap",
    justifyContent:"center",
    position:"relative"
  },

  winLine:{
    position:"absolute",
    width:220,
    height:6,
    backgroundColor:"#22d3ee",
    borderRadius:10,
    // shadowColor: "#22d3ee",
    // shadowOpacity: 0.9,
    // shadowRadius: 12,
    // elevation: 10,
  }

});