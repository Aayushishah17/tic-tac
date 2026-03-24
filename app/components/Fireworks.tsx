import React from "react";
import { View, Dimensions } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";

const { width } = Dimensions.get("window");

export default function Fireworks() {
  return (
    <View style={{ position: "absolute", width: "100%", height: "100%",zIndex: 999,pointerEvents: "none" }}>
      
      {/* LEFT SIDE 🎆 */}
      <ConfettiCannon
        count={100}
        origin={{ x: 0, y: 0 }}
        explosionSpeed={350}
        fallSpeed={3000}
      />

      {/* RIGHT SIDE 🎆 */}
      <ConfettiCannon
        count={100}
        origin={{ x: width, y: 0 }}
        explosionSpeed={350}
        fallSpeed={3000}
      />

    </View>
  );
}