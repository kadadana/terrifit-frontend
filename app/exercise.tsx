import AppView from "@/components/AppView";
import { ExerciseInfoCard } from "@/components/ExerciseInfoCard";
import { BORDER_RADIUS, COLORS, SPACING } from "@/constants/theme";
import { MOCK_EXERCISES } from "@/mocks/mocks";
import { GlobalStyles } from "@/styles/globalStyles";
import { ExerciseMuscleGroupIcon, ExerciseTypeIcon } from "@/types/common/enum";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ExerciseScreen() {
  //TODO: #BACKEND - Fetch exercise details from API using the ID from params
  const { id } = useLocalSearchParams();

  const exercise = MOCK_EXERCISES.find((e) => e.id === id);

  if (!exercise) return null;

  return (
    <AppView
      isTabScreen={false}
      title={exercise.name}
      scrollable={true}
      showHeader={true}
    >
      <View style={GlobalStyles.container}>
        <View style={styles.mediaContainer}>
          <View style={styles.placeholderMedia}>
            <Ionicons name="fitness" size={80} color={COLORS.primary} />
            <Text style={styles.mediaText}>Animation Placeholder</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <ExerciseInfoCard
            label="Muscle"
            value={`${exercise.muscleGroup.toUpperCase()}`}
            icon={
              ExerciseMuscleGroupIcon[
                exercise.muscleGroup
                  .toUpperCase()
                  .toString() as keyof typeof ExerciseMuscleGroupIcon
              ]
            }
          />

          <ExerciseInfoCard
            label="Type"
            value={`${exercise.type.toUpperCase()}`}
            icon={
              ExerciseTypeIcon[
                exercise.type
                  .toUpperCase()
                  .toString() as keyof typeof ExerciseTypeIcon
              ]
            }
          />
        </View>

        <View
          style={[
            GlobalStyles.contentContainer,
            {
              backgroundColor: "transparent",
              marginVertical: 0,
              padding: 0,
            },
          ]}
        >
          <Text style={GlobalStyles.title}>Instructions</Text>
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionText}>
              {exercise.description ||
                "No description available for this exercise."}
            </Text>
          </View>
        </View>
      </View>
    </AppView>
  );
}

const styles = StyleSheet.create({
  mediaContainer: {
    width: "100%",
    height: 250,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.l,
    overflow: "hidden",
    marginBottom: SPACING.l,
    borderWidth: 1,
    borderColor: COLORS.border_dark,
  },
  placeholderMedia: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  mediaText: {
    color: COLORS.gray,
    marginTop: 10,
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    gap: SPACING.m,
    marginBottom: SPACING.l,
  },
  descriptionCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.l,
    borderRadius: BORDER_RADIUS.m,
    borderWidth: 1,
    borderColor: COLORS.border_dark,
  },
  descriptionText: {
    color: COLORS.gray,
    lineHeight: 22,
    fontSize: 15,
  },
});
