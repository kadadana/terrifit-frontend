import { COLORS, MARGIN, SPACING } from "@/constants/theme";
import { GlobalStyles } from "@/styles/globalStyles";
import { ProfileView } from "@/types/views/profile";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import ProgramItemCard from "./ProgramItemCard";
import { StatCard } from "./StatCard";

interface ProfileContentProps {
  profile: ProfileView;
  isOwnProfile?: boolean;
}

export const ProfileContent = ({
  profile,
  isOwnProfile = false,
}: ProfileContentProps) => {
  const calculateAge = (birthDate?: Date) => {
    if (!birthDate) return "N/A";
    const birth = new Date(birthDate);
    return new Date().getFullYear() - birth.getFullYear();
  };

  const programs = profile.programs?.filter((program) => program.isPublic);

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            {profile.avatarUrl ? (
              <Image
                source={{ uri: profile.avatarUrl }}
                style={styles.avatar}
              />
            ) : (
              <Ionicons name="person" size={50} color={COLORS.gray} />
            )}
          </View>
          <Text style={[GlobalStyles.title, { marginTop: SPACING.s }]}>
            {profile.username}
          </Text>
          {profile.bio && <Text style={styles.bioText}>{profile.bio}</Text>}
        </View>

        <View style={styles.statsRow}>
          <StatCard
            label="Height"
            value={`${profile.height} cm`}
            icon="resize"
          />
          <StatCard
            label="Weight"
            value={`${profile.weight} kg`}
            icon="speedometer"
          />
          <StatCard
            label="Age"
            value={calculateAge(profile.birthDate)}
            icon="calendar"
          />
          <StatCard
            label="Gender"
            value={profile.gender.toUpperCase()}
            icon="transgender"
          />
        </View>
      </View>
      <Text
        style={[GlobalStyles.title, { fontSize: 20, marginBottom: SPACING.m }]}
      >
        {isOwnProfile ? "My Programs" : "Programs"}
      </Text>
      <View
        style={[
          {
            paddingBottom: SPACING.m,
            justifyContent: "space-between",
            height: null,
            backgroundColor: COLORS.background,
          },
        ]}
      >
        {programs!.length > 0 ? (
          programs!.map((item) => (
            <View key={item.id}>
              <ProgramItemCard programItem={item} />
            </View>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={{ color: COLORS.gray }}>No programs found.</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: SPACING.m,
    alignItems: "center",
    marginBottom: MARGIN.m,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  bioText: { color: COLORS.gray, textAlign: "center", marginTop: 4 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: MARGIN.m,
  },
  emptyContainer: { alignItems: "center", marginTop: 20 },
});
