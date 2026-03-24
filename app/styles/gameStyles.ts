import { StyleSheet } from "react-native";

export default StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3b0764",
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
    textShadowColor: "#ff00ff",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },

  status: {
    fontSize: 20,
    color: "#f0abfc",
    marginBottom: 25,
  },

  board: {
    width: 300,
    flexDirection: "row",
    flexWrap: "wrap",
    borderWidth: 3,
    borderColor: "#a855f7",
    borderRadius: 12,
    shadowColor: "#ff00ff",
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 10,
  },

  square: {
    width: 100,
    height: 100,
    borderWidth: 1,
    borderColor: "#9333ea",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4c1d95",
  },

  squareText: {
    fontSize: 44,
    fontWeight: "bold",
    color: "#22d3ee",
    textShadowColor: "#22d3ee",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },

  buttonContainer: {
    marginTop: 25,
    width: 200,
  }

});