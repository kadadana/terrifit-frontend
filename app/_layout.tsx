import { COLORS } from "@/constants/theme";
import { BlurView } from "expo-blur";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  if (Platform.OS === "android") {
    return (
      <SafeAreaProvider>
        <View
          style={{
            flex: 1,
            backgroundColor: COLORS.background,
          }}
        >
          <StatusBar style="light" />
          <SafeAreaView style={{ flex: 1 }}>
            <Stack
              screenOptions={{
                headerShown: false,
                headerTitleAlign: "center",
                headerTransparent: true,
                headerTintColor: COLORS.primary,
                headerBackground: () => (
                  <BlurView
                    intensity={80}
                    tint="dark"
                    style={StyleSheet.absoluteFill}
                  />
                ),
                headerTitleStyle: {
                  fontWeight: "900",
                  fontSize: 22,
                  color: COLORS.primary,
                },
                headerShadowVisible: false,
                contentStyle: {
                  backgroundColor: COLORS.background,
                },
              }}
            >
              <Stack.Screen
                name="index"
                options={{
                  title: "TerriFit",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="login"
                options={{
                  title: "",
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="create-profile"
                options={{
                  title: "Create Profile",
                }}
              />
              <Stack.Screen
                name="(tabs)"
                options={{
                  title: "TerriFit",
                }}
              />
              <Stack.Screen
                name="calendar"
                options={{
                  title: "History",
                }}
              />
              <Stack.Screen
                name="program"
                options={{
                  title: "Program",
                }}
              />
              <Stack.Screen
                name="sign-up"
                options={{
                  title: "Sign Up",
                }}
              />
              <Stack.Screen
                name="create-profile"
                options={{
                  title: "Create Profile",
                }}
              />
              <Stack.Screen
                name="exercise"
                options={{
                  title: "Exercise",
                }}
              />
            </Stack>
          </SafeAreaView>
        </View>
      </SafeAreaProvider>
    );
  } else {
    return (
      <SafeAreaProvider>
        <View
          style={{
            flex: 1,
            backgroundColor: COLORS.background,
          }}
        >
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              headerTitleAlign: "center",
              headerTransparent: true,
              headerStyle: {
                backgroundColor: "transparent",
              },
              headerTintColor: COLORS.primary,
              headerTitleStyle: { fontWeight: "900", fontSize: 22 },
              headerShadowVisible: false,
              headerBackButtonDisplayMode: "minimal",
            }}
          >
            <Stack.Screen
              name="login"
              options={{ title: "Login", headerShown: false }}
            />
            <Stack.Screen name="(tabs)" options={{ title: "TerriFit" }} />
            <Stack.Screen name="calendar" options={{ title: "History" }} />
            <Stack.Screen name="program" options={{ title: "Program" }} />
            <Stack.Screen name="index" options={{ title: "" }} />
            <Stack.Screen name="sign-up" options={{ title: "Sign Up" }} />
            <Stack.Screen name="exercise" options={{ title: "Exercise" }} />
            <Stack.Screen
              name="create-profile"
              options={{ title: "Create Profile" }}
            />
          </Stack>
        </View>
      </SafeAreaProvider>
    );
  }
}
