import { BORDER_RADIUS, COLORS, MARGIN, SPACING } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { ProgramView } from "@/types/views/ProgramView";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PlayCircle from "./PlayCircle";

/**
 * ProgramItemCard Component
 * * A navigational card component that displays a summary of a training program.
 * It features safe navigation to the program details and includes a quick-action
 * PlayButton for starting the workout.
 * @param {ProgramView} programItem - The program data object containing name, owner details, and save count.
 * @example
 * // Usage in a list of training programs:
 * <ProgramItemCard programItem={item} />
 * @example
 * // Navigates to: /program?id={programItem.id}
 * @returns {JSX.Element} A touchable card with program info and a play action button.
 */
const ProgramItemCard: React.FC<{ programItem: ProgramView }> = ({
  programItem,
}) => {
  const { safePush } = useSafeNavigation();
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => {
        if (programItem?.id) {
          safePush("/program", { id: programItem.id });
        }
      }}
      style={styles.programItem}
    >
      <View style={styles.programInfo}>
        <Text style={styles.exerciseName}>{programItem.name}</Text>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>{programItem.owner.username}</Text>
          <View style={styles.dot} />
          <Text style={styles.footerText}>{programItem.saveCount} saves</Text>
        </View>
      </View>

      <PlayCircle id={programItem.id} type={"program"} />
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
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  playCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginLeft: 25,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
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

export default ProgramItemCard;
