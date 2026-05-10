import AppView from "@/components/AppView";
import ProgramDetailCard from "@/components/ProgramDetailCard";
import { COLORS, MARGIN } from "@/constants/theme";
import { MOCK_PROGRAMS } from "@/mocks/mocks";
import { GlobalStyles } from "@/styles/globalStyles";
import { ProgramActivityView } from "@/types/views/program-activity";
import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CalendarScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [selectedFullDate, setSelectedFullDate] = useState(today);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayRaw = new Date(year, month, 1).getDay();
  const shiftIndex = firstDayRaw;

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const dayLabels = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const formatDate = (date: any) => {
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;
    try {
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().split("T")[0];
    } catch (e) {
      return null;
    }
  };

  const programMap = useMemo(() => {
    return MOCK_PROGRAMS.reduce(
      (acc, prog) => {
        const key = formatDate(prog.date);
        if (key) acc[key] = prog;
        return acc;
      },
      {} as Record<string, ProgramActivityView>,
    );
  }, [MOCK_PROGRAMS]);

  const selectedDateStr = formatDate(selectedFullDate);
  const currentProgram = programMap[selectedDateStr || ""];

  return (
    <AppView
      scrollable={false}
      isTabScreen={false}
      showHeader={true}
      title="Calendar"
    >
      <View>
        <View style={styles.calendarHeader}>
          <TouchableOpacity
            onPress={() => setCurrentDate(new Date(year, month - 1))}
          >
            <Ionicons name="chevron-back" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <Text style={[GlobalStyles.title, { fontSize: 20 }]}>
            {monthName}
          </Text>
          <TouchableOpacity
            onPress={() => setCurrentDate(new Date(year, month + 1))}
          >
            <Ionicons name="chevron-forward" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <View>
          <View style={[GlobalStyles.contentContainer, { height: "auto" }]}>
            <View style={styles.weekNamesRow}>
              {dayLabels.map((day) => (
                <View key={day} style={styles.dayBoxWrapper}>
                  <Text style={styles.weekDayText}>{day}</Text>
                </View>
              ))}
            </View>

            <View style={styles.daysGrid}>
              {Array.from({ length: shiftIndex }).map((_, i) => (
                <View key={`empty-${i}`} style={styles.dayBoxWrapper} />
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const iterDate = new Date(year, month, dayNum);
                iterDate.setHours(0, 0, 0, 0);

                const dateStr = formatDate(iterDate);
                const isToday = iterDate.getTime() === today.getTime();
                const isPast = iterDate.getTime() < today.getTime();
                const isSelected = dateStr === selectedDateStr;

                const prog = programMap[dateStr || ""];

                let bottomDotColor = null;
                if (prog) {
                  if (prog.isDone) bottomDotColor = COLORS.greenDot;
                  else if (isPast) bottomDotColor = COLORS.primary;
                  else bottomDotColor = COLORS.blueDot;
                }

                return (
                  <View key={dayNum} style={styles.dayBoxWrapper}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => setSelectedFullDate(iterDate)}
                      style={[
                        styles.dayBox,
                        isSelected && { backgroundColor: COLORS.background },
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          isSelected && {
                            color: COLORS.primaryText,
                            fontWeight: "bold",
                          },
                        ]}
                      >
                        {dayNum}
                      </Text>

                      {isToday && (
                        <View
                          style={[
                            styles.statusDot,
                            { backgroundColor: COLORS.primaryText, top: 8 },
                          ]}
                        />
                      )}

                      {bottomDotColor && (
                        <View
                          style={[
                            styles.statusDot,
                            { backgroundColor: bottomDotColor, bottom: 8 },
                          ]}
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>

          {currentProgram?.id && <ProgramDetailCard {...currentProgram} />}
        </View>
      </View>
    </AppView>
  );
}

const styles = StyleSheet.create({
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  content: {
    paddingBottom: 50,
    paddingHorizontal: 15,
  },
  weekNamesRow: {
    flexDirection: "row",
    width: "100%",
    marginBottom: MARGIN.m,
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
  },
  dayBoxWrapper: {
    width: "14.28%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  dayBox: {
    width: "80%",
    height: "80%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  weekDayText: {
    color: COLORS.gray_dark,
    fontSize: 11,
    fontWeight: "bold",
  },
  dayText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "600",
  },
  statusDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    position: "absolute",
    alignSelf: "center",
    margin: -5,
  },
});
