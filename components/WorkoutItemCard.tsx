import { COLORS, MARGIN, SPACING } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { WorkoutView } from "@/types/views/workout";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TextTicker from "react-native-text-ticker";
import PlayCircle from "./PlayCircle";

interface WorkoutItemProps {
  workout: WorkoutView;
}

/**
 * WorkoutItemCard Component
 * * A detailed card representing a single exercise entry within a workout session.
 * It dynamically displays set/rep counts, weight loads (or bodyweight), and rest timers.
 *
 * @param {WorkoutView} workout - The workout object containing exercise specifics such as sets, reps, weight, and rest intervals.
 *
 * @features
 * - Rep vs. Duration: Automatically switches between rendering repetition counts or time-based duration (seconds).
 * - Weight Context: Displays weight in 'kg' or labels it as 'Body' for bodyweight-only movements.
 * - Rest Timer: Conditionally renders a timer icon and rest period if a rest value is provided.
 *
 * @example
 * // Standard weight training item:
 * <WorkoutItemCard workout={{ exerciseId: "Bench Press", set: 4, rep: 8, weight: 80, rest: 90 }} />
 *
 * @todo Implement navigation to the detailed Exercise Info screen upon card interaction.
 * @returns {JSX.Element} A stylized card showcasing exercise parameters with a quick-start action.
 */
const WorkoutItemCard: React.FC<WorkoutItemProps> = ({ workout }) => {
  const { safePush } = useSafeNavigation();
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => {
        safePush("/exercise", { id: workout.exerciseId });
      }}
      style={styles.workoutItem}
    >
      <View style={styles.workoutInfo}>
        <TextTicker
          style={styles.exerciseName}
          duration={2000}
          bounce
          loop
          scroll={false}
          repeatSpacer={50}
          marqueeDelay={1000}
          shouldAnimateTreshold={10}
        >
          {workout.exerciseName}
        </TextTicker>
        <Text style={styles.setInfo}>
          {workout.set} Sets ×{" "}
          {workout.rep ? `${workout.rep} Reps` : `${workout.duration}s`}
        </Text>
      </View>

      <View style={styles.weightBadge}>
        <Text style={styles.weightText}>
          {workout.weight ? `${workout.weight} kg` : "Body"}
        </Text>
        {workout.rest && (
          <View style={styles.restRow}>
            <Ionicons name="timer-outline" size={12} color={COLORS.gray} />
            <Text style={styles.restText}>{workout.rest}s rest</Text>
          </View>
        )}
      </View>
      <PlayCircle id={workout.exerciseId} type="exercise" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  workoutItem: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    padding: SPACING.l,
    borderRadius: 22,
    marginTop: MARGIN.m,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: COLORS.border_dark,
  },
  workoutInfo: {
    flex: 1,
  },
  exerciseName: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  setInfo: {
    color: "#555",
    fontSize: 14,
    fontWeight: "600",
  },
  weightBadge: {
    alignItems: "flex-end",
  },
  weightText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: "bold",
  },
  restRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  restText: {
    color: COLORS.gray_dark,
    fontSize: 12,
    marginLeft: 4,
  },
});

export default WorkoutItemCard;
