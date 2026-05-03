import { COLORS, MARGIN } from "@/constants/theme";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function AuthCheck() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUserStatus();
  }, []);

  const checkUserStatus = async () => {
    //TODO: Gonna check token with AsyncStorage or SecureStore
    setTimeout(() => {
      const userToken = null;

      if (userToken) {
        router.replace("/(tabs)/home");
      } else {
        router.replace("/login");
      }
      setIsLoading(false);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>TerriFit</Text>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.text}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    fontSize: 42,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: MARGIN.l,
  },
  text: {
    color: COLORS.gray,
    marginTop: MARGIN.m,
    fontSize: 16,
  },
});
