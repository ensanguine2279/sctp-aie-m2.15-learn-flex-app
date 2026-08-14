import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Row 1 */}
      <View style={styles.row}>
        <View style={[styles.box, { backgroundColor: "#ff6b6b" }]}>
          <Text style={styles.text}>1</Text>
        </View>
        <View style={[styles.box, { backgroundColor: "#fcc419" }]}>
          <Text style={styles.text}>2</Text>
        </View>
        <View style={[styles.box, { backgroundColor: "#51cf66" }]}>
          <Text style={styles.text}>3</Text>
        </View>
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        <View style={[styles.box, { backgroundColor: "#339af0" }]}>
          <Text style={styles.text}>4</Text>
        </View>
        <View style={[styles.box, { backgroundColor: "#845ef7" }]}>
          <Text style={styles.text}>5</Text>
        </View>
        <View style={[styles.box, { backgroundColor: "#ff922b" }]}>
          <Text style={styles.text}>6</Text>
        </View>
      </View>

      <StatusBar hidden />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    flexDirection: "column",
    justifyContent: "center",
  },
  row: {
    flex: 1,
    flexDirection: "row",
  },
  box: {
    flex: 1,
    aspectRatio: 1, // Ensures each box is square
    justifyContent: "center",
    alignItems: "center",
    margin: 4, // Optional spacing between grid items
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});
