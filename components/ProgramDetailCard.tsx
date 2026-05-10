import { COLORS } from "@/constants/theme";
import { GlobalStyles } from "@/styles/globalStyles";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

/**
 * ProgramDetailCard Component
 * * A summary card that displays daily program information. It differentiates
 * between a "Training Day" and a "Rest Day" based on the program data.
 * @param {string} id - Unique identifier for the program to be fetched from the backend.
 * @example
 * // For an active training day:
 * <ProgramDetailCard id="prog-123" />
 * @example
 * // In a list or dashboard overview:
 * <ProgramDetailCard id={dailyProgram.id} />
 * @todo Implement backend integration to replace the sampleProgram mock data.
 */
export default function ProgramDetailCard({ id }: { id: string }) {
  //TODO: #BACKEND Get program info from backend
  const sampleProgram = {
    id: "",
    name: "sghsajg",
    description: "skgsklgjskgsj",
    workouts: [
      {
        id: "dgjashg",
      },
      {
        id: "dgjashg",
      },
    ],
  };
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        GlobalStyles.contentContainer,
        {
          justifyContent: "space-between",
          alignItems: "center",
        },
      ]}
    >
      <Text style={styles.cardTitle}>
        {sampleProgram ? "Training Day" : "Rest Day"}
      </Text>

      <View style={GlobalStyles.divider} />

      <View>
        <Text style={[styles.programName, !sampleProgram && { color: "#555" }]}>
          {sampleProgram ? sampleProgram.name : "Rest & Recovery"}
        </Text>

        {sampleProgram && sampleProgram.description && (
          <Text style={styles.descriptionText} numberOfLines={1}>
            {sampleProgram.description}
          </Text>
        )}

        {sampleProgram && (
          <View style={styles.workoutCountBadge}>
            <Text style={styles.workoutCountText}>
              {sampleProgram.workouts.length} EXERCISES
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardTitle: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  programName: {
    color: COLORS.primaryText,
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  descriptionText: {
    color: COLORS.gray,
    fontSize: 14,
    marginTop: 4,
    textAlign: "center",
  },
  workoutCountBadge: {
    marginTop: 12,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  workoutCountText: {
    color: "#666",
    fontSize: 10,
    fontWeight: "bold",
  },
});
