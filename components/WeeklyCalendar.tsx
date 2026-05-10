import { COLORS, MARGIN, SPACING } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { GlobalStyles } from "@/styles/globalStyles";
import { ProgramActivityView } from "@/types/views/program-activity";
import { getWeekDays } from "@/utils/dateHelpers";
import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const DAY_WIDTH = (SCREEN_WIDTH - 30) / 7;

/**
 * WeeklyCalendar Component
 * * An interactive weekly horizontal calendar that maps user program activities to specific days.
 * Features include date selection, status indicators (dots) for workouts,
 * and a detail view for the selected day's focus.
 * @param {ProgramActivityView[]} programs - Array of program activities to populate the calendar.
 * @features
 * - Auto-calculates the current week using `getWeekDays`.
 * - Visual indicators:
 * - Top White Dot: Current day (Today).
 * - Green Bottom Dot: Completed workout.
 * - Red Bottom Dot: Missed workout (Past).
 * - Blue Bottom Dot: Scheduled workout (Future).
 * - Safe navigation to full calendar view and specific program details.
 * @example
 * <WeeklyCalendar programs={userWeeklyData} />
 * @returns {JSX.Element} A comprehensive weekly overview with dynamic focus details.
 */
export default function WeeklyCalendar({
  programs,
}: {
  programs: ProgramActivityView[];
}) {
  const { safePush } = useSafeNavigation();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [selectedFullDate, setSelectedFullDate] = useState(today);

  const weekDays = getWeekDays();

  const formatDate = (date: Date) => {
    const d = new Date(date);
    if (isNaN(d.getTime())) return "";
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().split("T")[0];
  };

  const programMap = useMemo(() => {
    return programs.reduce(
      (acc, prog) => {
        const key = formatDate(prog.date);
        if (key) acc[key] = prog;
        return acc;
      },
      {} as Record<string, ProgramActivityView>,
    );
  }, [programs]);

  const selectedDateStr = formatDate(selectedFullDate);
  const currentWorkout = programMap[selectedDateStr];
  const isTodaySelected = selectedDateStr === formatDate(today);

  return (
    <View>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => safePush("/calendar")}
        style={GlobalStyles.contentContainer}
      >
        <View style={styles.headerRow}>
          <Text style={styles.cardHeaderTitle}>Weekly Program</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
        </View>

        <View style={styles.daysRow}>
          {weekDays.map((item, index) => {
            const itemDate = new Date(item.fullDate);
            itemDate.setHours(0, 0, 0, 0);
            const dateStr = formatDate(itemDate);

            const isSelected = dateStr === selectedDateStr;
            const isToday = item.isToday;
            const isPast = itemDate.getTime() < today.getTime();
            const isFuture = itemDate.getTime() > today.getTime();

            const prog = programMap[dateStr || ""];

            let topDotColor = isToday ? COLORS.white : null;
            let bottomDotColor = null;

            if (prog) {
              if (prog.isDone) bottomDotColor = COLORS.greenDot;
              else if (isPast) bottomDotColor = COLORS.primary;
              else bottomDotColor = COLORS.blueDot;
            }

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                style={[
                  styles.dayCard,
                  isSelected && { backgroundColor: COLORS.background },
                ]}
                onPress={() => setSelectedFullDate(itemDate)}
              >
                {topDotColor && (
                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: topDotColor, top: 10 },
                    ]}
                  />
                )}

                <Text
                  style={[
                    styles.dayName,
                    isSelected && { color: COLORS.white },
                  ]}
                >
                  {item.dayName}
                </Text>
                <Text
                  style={[
                    styles.dayNumber,
                    isSelected && { color: COLORS.white },
                  ]}
                >
                  {item.dayNumber}
                </Text>

                {bottomDotColor && (
                  <View
                    style={[
                      styles.statusDot,
                      {
                        backgroundColor: bottomDotColor,
                        bottom: 10,
                      },
                    ]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        style={{ flex: 1 }}
        onPress={() => {
          if (currentWorkout?.id) {
            safePush("/program", { id: currentWorkout.id });
          }
        }}
      >
        <View
          style={[
            GlobalStyles.contentContainer,
            {
              flex: 1,
              justifyContent: "space-around",
              alignItems: "center",
              minHeight: 120,
            },
          ]}
        >
          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={[styles.workoutTitle, { textAlign: "center" }]}>
              {isTodaySelected ? "Today's Focus" : "Selected Day Focus"}
            </Text>
          </View>

          <View style={[GlobalStyles.divider, { width: "80%" }]} />

          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text
              style={[
                styles.workoutName,
                !currentWorkout && { color: COLORS.gray },
                { textAlign: "center" },
              ]}
            >
              {currentWorkout ? `Program #${currentWorkout.id}` : "Rest Day"}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: MARGIN.m,
    paddingHorizontal: SPACING.s,
  },
  cardHeaderTitle: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: "bold",
  },
  daysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayName: {
    color: COLORS.gray,
    fontSize: 10,
    fontWeight: "bold",
  },
  dayNumber: {
    color: COLORS.primaryText,
    fontSize: 18,
    fontWeight: "bold",
    marginTop: MARGIN.xs,
  },
  workoutTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "bold",
    textTransform: "uppercase",
    textAlign: "center",
  },
  workoutName: {
    color: COLORS.primaryText,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  dotContainer: {
    flexDirection: "row",
    position: "absolute",
    bottom: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  dayCard: {
    width: DAY_WIDTH - 4,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: SPACING.m,
    height: 80,
    position: "relative",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    position: "absolute",
  },
});
