import AppView from "@/components/AppView";
import SocialPost from "@/components/SocialPost";
import WeeklyCalendar from "@/components/WeeklyCalendar";
import { COLORS, MARGIN, SPACING } from "@/constants/theme";
import { MOCK_POSTS, MOCK_PROGRAMS } from "@/mocks/mocks";
import { GlobalStyles } from "@/styles/globalStyles";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <AppView
      isTabScreen={true}
      scrollable={true}
      showHeader={true}
      title="TerriFit"
    >
      <View>
        <WeeklyCalendar programs={MOCK_PROGRAMS} />

        <View
          style={[
            GlobalStyles.contentContainer,
            {
              marginVertical: 0,
              justifyContent: "space-between",
              height: null,
            },
          ]}
        >
          <View style={styles.headerRow}>
            <Text style={styles.cardHeaderTitle}>Feed</Text>
          </View>
          <View style={GlobalStyles.divider} />
          {MOCK_POSTS.map((post) => (
            <SocialPost key={post.id} {...post} />
          ))}
        </View>
      </View>
    </AppView>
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
});
