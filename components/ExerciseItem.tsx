import { BORDER_RADIUS, COLORS, MARGIN, SPACING } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { ExerciseView } from "@/types/views/exercise";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PlayCircle from "./PlayCircle";

/**
 * ExerciseItemCard Component
 * * A navigational card component that displays a summary of a training exercise.
 * It features safe navigation to the exercise details and includes a quick-action
 * PlayButton for starting the workout.
 * @param {ExerciseView} exerciseItem - The exercise data object containing name, muscle group, and type.
 * @example
 * // Usage in a list of training programs:
 * <ExerciseItemCard exerciseItem={item} />
 * @example
 * // Navigates to: /exercise?id={exerciseItem.id}
 * @returns {JSX.Element} A touchable card with exercise info and a play action button.
 */
const ExerciseItemCard: React.FC<{ exerciseItem: ExerciseView }> = ({
  exerciseItem,
}) => {
  const { safePush } = useSafeNavigation();
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => {
        safePush("/exercise", { id: exerciseItem.id });
      }}
      style={styles.programItem}
    >
      <View style={styles.programInfo}>
        <Text style={styles.exerciseName}>{exerciseItem.name}</Text>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>
            {exerciseItem.muscleGroup.toUpperCase()}
          </Text>
          <View style={styles.dot} />
          <Text style={styles.footerText}>
            {exerciseItem.type.toUpperCase()}
          </Text>
        </View>
      </View>

      <PlayCircle id={exerciseItem.id} type={"exercise"} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  programItem: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    padding: SPACING.l,
    borderRadius: BORDER_RADIUS.l,
    marginTop: MARGIN.m,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: COLORS.border_dark,
  },
  programInfo: {
    flex: 1,
  },
  exerciseName: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  footerText: {
    color: COLORS.gray,
    fontSize: 13,
    fontWeight: "500",
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.gray_dark,
    marginHorizontal: 8,
  },
});

export default ExerciseItemCard;
