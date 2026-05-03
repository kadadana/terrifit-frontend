import AppView from "@/components/AppView";
import { COLORS, SPACING } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { useCreateAccountStore } from "@/store/createAccountStore";
import { GlobalStyles } from "@/styles/globalStyles";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignUpScreen() {
  const { safePush, safeReplace } = useSafeNavigation();

  const [email, setEmail] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");

  const { updateUser, resetStore } = useCreateAccountStore();
  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleNext = () => {
    if (password1 === "" || password2 === "" || email === "") {
      Alert.alert("Error", "Please fill the form!");
      return;
    } else {
      if (!validateEmail(email)) {
        Alert.alert("Error", "Please enter a valid e-mail!");
        return;
      }
      if (password1 !== password2) {
        Alert.alert("Error", "Passwords doesn't match!");
        return;
      } else if (password1.length < 8) {
        Alert.alert("Error", "Please choose a stronger password!");
        return;
      }
      updateUser({ email, password: password1 });
      safePush("/create-profile");
    }
  };

  return (
    <AppView
      scrollable={false}
      isTabScreen={false}
      showHeader={true}
      title="Create Profile"
    >
      <View style={styles.signUpContainer}>
        <Text style={styles.title}>Create your TerriFit account for free</Text>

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
            value={password1}
            onChangeText={setPassword1}
            secureTextEntry
          />
          <TextInput
            style={GlobalStyles.primaryInput}
            placeholder="Password"
            value={password2}
            onChangeText={setPassword2}
            secureTextEntry
          />

          <TouchableOpacity
            style={GlobalStyles.primaryButton}
            onPress={handleNext}
          >
            <Text style={GlobalStyles.buttonText}>Next</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={GlobalStyles.secondaryButton}
            onPress={() => {
              {
                resetStore();
                safeReplace("/login", {});
              }
            }}
          >
            <Text style={GlobalStyles.buttonText}>Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    </AppView>
  );
}

const styles = StyleSheet.create({
  signUpContainer: {
    paddingHorizontal: SPACING.m,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.white,
    marginBottom: 40,
    textAlign: "center",
  },
  inputContainer: {
    width: "100%",
  },
});
