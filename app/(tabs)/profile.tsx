import AppView from "@/components/AppView";
import ProgramItemCard from "@/components/ProgramItemCard";
import { COLORS, MARGIN, SPACING } from "@/constants/theme";
import { MOCK_PROFILE } from "@/mocks/mocks";
import { GlobalStyles } from "@/styles/globalStyles";
import React from "react";
import { FlatList, Platform, StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  const currentProfile = MOCK_PROFILE;

  return (
    <AppView isTabScreen={true} scrollable={false}>
      <View style={GlobalStyles.container}>
        <Text style={GlobalStyles.title}>{currentProfile.username}</Text>
        <View style={[GlobalStyles.contentContainer, styles.boxStyle]}>
          <Text style={styles.boxText}>Height</Text>
          <View style={GlobalStyles.divider}></View>
          <Text style={[styles.boxText, { color: COLORS.primary }]}>
            {currentProfile.height}
          </Text>
        </View>
        <View style={[GlobalStyles.contentContainer, styles.boxStyle]}>
          <Text style={styles.boxText}>Height</Text>
          <View style={GlobalStyles.divider}></View>
          <Text style={[styles.boxText, { color: COLORS.primary }]}>
            {currentProfile.height}
          </Text>
        </View>
        <View style={[GlobalStyles.contentContainer, styles.boxStyle]}>
          <Text style={styles.boxText}>Height</Text>
          <View style={GlobalStyles.divider}></View>
          <Text style={[styles.boxText, { color: COLORS.primary }]}>
            {currentProfile.height}
          </Text>
        </View>
        <View style={[GlobalStyles.contentContainer, styles.boxStyle]}>
          <Text style={styles.boxText}>Height</Text>
          <View style={GlobalStyles.divider}></View>
          <Text style={[styles.boxText, { color: COLORS.primary }]}>
            {currentProfile.height}
          </Text>
        </View>
      </View>

      <FlatList
        data={currentProfile.programs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <ProgramItemCard programItem={item} />
          </View>
        )}
        contentContainerStyle={{
          paddingBottom: Platform.OS === "ios" ? 323 : 20,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: COLORS.gray, fontSize: 16 }}>
              No program shown in this profile."
            </Text>
          </View>
        )}
      />
    </AppView>
  );
}

const styles = StyleSheet.create({
  boxText: {
    fontSize: 18,
    color: COLORS.white,
  },
  boxStyle: {
    padding: SPACING.m,
    margin: MARGIN.s,
    height: "auto",
    width: 100,
    alignItems: "center",
  },
});
