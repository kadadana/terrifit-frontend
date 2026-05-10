import AppView from "@/components/AppView";
import { COLORS, SPACING } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { GlobalStyles } from "@/styles/globalStyles";
import * as SecureStore from "expo-secure-store";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const { safePush, safeReplace } = useSafeNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (email === "admin" && password === "123") {
      await SecureStore.setItemAsync(
        "userToken",
        "gercek_veya_gecici_token_degeri",
      );
      safeReplace("/home");
    } else {
      Alert.alert("Error", "Username or password is wrong!");
    }
  };

  return (
    <AppView scrollable={false} isTabScreen={false} showHeader={false}>
      <View style={styles.loginContainer}>
        <Text style={styles.logo}>TerriFit</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={GlobalStyles.primaryInput}
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
          <TextInput
            style={GlobalStyles.primaryInput}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={GlobalStyles.primaryButton}
            onPress={handleLogin}
          >
            <Text style={GlobalStyles.buttonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={GlobalStyles.secondaryButton}
            onPress={() => {
              {
                safeReplace("/sign-up", {});
              }
            }}
          >
            <Text style={GlobalStyles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </AppView>
  );
}

const styles = StyleSheet.create({
  loginContainer: {
    paddingTop: "40%",
    paddingHorizontal: SPACING.m,
  },
  logo: {
    fontSize: 40,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 40,
    textAlign: "center",
  },
  inputContainer: {
    width: "100%",
  },
});
