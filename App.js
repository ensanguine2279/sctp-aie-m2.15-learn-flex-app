import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Header</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.contentText}>Content</Text>
      </View>
      <StatusBar hidden />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // This makes the container take up the full height of the screen
    flexDirection: "column", // This arranges the child views (header and content) in a vertical column
  },
  header: {
    flex: 1,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
  },
  // A header bar at the top taking one-quarter of the screen height, with a dark background and white centred text reading "Header"
  headerText: {
    color: "#fff",
    fontSize: 18,
  },
  // A content area taking the remaining three-quarters, with a light grey background and centred text reading "Content"
  content: {
    flex: 3,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  contentText: {
    color: "#333",
    fontSize: 18,
  },
});
