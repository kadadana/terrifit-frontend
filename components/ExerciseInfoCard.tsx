import { COLORS, SPACING } from "@/constants/theme";
import { GlobalStyles } from "@/styles/globalStyles";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ExerciseInfoCardProps {
  label: string;
  value: string | number;
  icon: keyof typeof Ionicons.glyphMap;
}

export const ExerciseInfoCard = ({
  label,
  value,
  icon,
}: ExerciseInfoCardProps) => (
  <TouchableOpacity style={[GlobalStyles.contentContainer, styles.statBox]}>
    <Text style={styles.statLabel}>{label}</Text>
    <View style={[GlobalStyles.divider, { marginVertical: 4 }]} />
    <Ionicons
      name={icon}
      size={20}
      color={COLORS.primary}
      style={{ marginBottom: 4 }}
    />
    <Text style={styles.statValue}>{value}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  statBox: {
    flex: 1,
    marginHorizontal: 4,
    height: "auto",
    paddingVertical: SPACING.s,
    alignItems: "center",
    minWidth: 70,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.gray,
    textTransform: "uppercase",
    fontWeight: "bold",
  },
  statValue: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: "bold",
  },
});
