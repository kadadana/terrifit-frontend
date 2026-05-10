import { BORDER_RADIUS, COLORS, MARGIN } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

interface PlayCircleProps {
  id: string | number;
  type: "exercise" | "program";
}
/**
 * Play Button - Dynamic routing.
 * @param id
 * @param type - program or exercise
 * @example
 * <PlayCircle id="123" type="program" />
 */
export default function PlayCircle({ id, type }: PlayCircleProps) {
  const { safePush } = useSafeNavigation();

  const handlePress = () => {
    const targetRoute = `/${type}` as any;
    safePush(targetRoute, { id: id });
  };

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={handlePress}
      style={
        type === "program"
          ? styles.playCircle
          : [
              styles.playCircle,
              {
                backgroundColor: COLORS.gray_dark,
                shadowColor: COLORS.gray_dark,
              },
            ]
      }
    >
      <Ionicons
        name={type === "program" ? "play" : "information-sharp"}
        size={18}
        color={COLORS.white}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  playCircle: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.l,
    marginLeft: MARGIN.l,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
});
