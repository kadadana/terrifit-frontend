import { COLORS } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import MaskedView from "@react-native-masked-view/masked-view";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const AppHeader = ({ title }: { title: string }) => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const canGoBack = router.canGoBack();

  const HEADER_HEIGHT = 64;
  const TOTAL_HEIGHT = insets.top + HEADER_HEIGHT;

  return (
    <View style={[styles.headerContainer, { height: TOTAL_HEIGHT }]}>
      <MaskedView
        style={StyleSheet.absoluteFill}
        maskElement={
          <LinearGradient
            colors={["black", "black", "transparent"]}
            locations={[0, 0.75, 1]}
            style={StyleSheet.absoluteFill}
          />
        }
      >
        <BlurView intensity={10} tint="dark" style={StyleSheet.absoluteFill} />
      </MaskedView>

      <LinearGradient
        colors={[COLORS.background, "rgba(0,0,0,0.3)", "transparent"]}
        locations={[0, 0.3, 0.7]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.content, { paddingTop: insets.top }]}>
        {canGoBack && (
          <TouchableOpacity
            onPress={() => router.back()}
            style={[
              styles.backButton,
              { top: insets.top - 10 + (HEADER_HEIGHT - 40) / 2 },
            ]}
          >
            <Ionicons name="chevron-back" size={32} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        <Text style={[styles.title, { top: -10 }]} numberOfLines={1}>
          {title}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  content: {
    flex: 1,
    height: 64,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: COLORS.primary,
    fontSize: 26,
    fontWeight: "900",
  },
  backButton: {
    position: "absolute",
    left: 10,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
});
