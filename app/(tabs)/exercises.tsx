import AppView from "@/components/AppView";
import { StyleSheet, Text } from "react-native";

//TODO: Implement Exercises screen
export default function ExercisesScreen() {
  return (
    <AppView
      scrollable={true}
      isTabScreen={true}
      showHeader={true}
      title="Exercises"
    >
      <Text style={styles.text}>Exercises</Text>
    </AppView>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "#fff",
    fontSize: 20,
  },
});
