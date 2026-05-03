import AppView from "@/components/AppView";
import WorkoutItemCard from "@/components/WorkoutItemCard";
import { COLORS, MARGIN, SPACING } from "@/constants/theme";
import { MOCK_PROGRAM_DETAILS } from "@/mocks/mocks";
import { GlobalStyles } from "@/styles/globalStyles";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProgramDetailScreen() {
  const { id } = useLocalSearchParams();
  const program = MOCK_PROGRAM_DETAILS;

  const ListHeader = () => (
    <View>
      <Text style={styles.programTitle}>{program.name}</Text>
      {program.description && (
        <Text style={styles.programDesc}>{program.description}</Text>
      )}
      <TouchableOpacity style={styles.startWorkoutButton} activeOpacity={0.9}>
        <Text style={styles.startText}>START WORKOUT</Text>
        <Ionicons name="play" size={18} color={COLORS.background} />
      </TouchableOpacity>
      <Text style={styles.sectionTitle}>Exercises</Text>
      <View style={[GlobalStyles.divider]}></View>
    </View>
  );

  return (
    <AppView
      isTabScreen={false}
      scrollable={true}
      showHeader={true}
      title={program.name}
    >
      <View style={{ paddingTop: SPACING.m }}>
        <ListHeader></ListHeader>
        {program.workouts?.map((item) => (
          <WorkoutItemCard key={item.id} workout={item} />
        ))}
      </View>
    </AppView>
  );
}

const styles = StyleSheet.create({
  programTitle: {
    color: COLORS.primaryText,
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: MARGIN.s,
  },
  programDesc: {
    color: COLORS.gray,
    fontSize: 15,
    lineHeight: 22,
  },
  sectionDivider: {
    borderBottomWidth: 2,
    borderBottomColor: "#222",
    paddingBottom: 10,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  startWorkoutButton: {
    margin: 20,
    alignSelf: "center",
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 35,
    alignItems: "center",
  },
  startText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 12,
  },
});
