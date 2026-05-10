import AppView from "@/components/AppView";
import { COLORS, MARGIN, SPACING } from "@/constants/theme";
import { useSafeNavigation } from "@/hooks/useSafeNavigation";
import { useCreateAccountStore } from "@/store/createAccountStore";
import { GlobalStyles } from "@/styles/globalStyles";
import { Gender } from "@/types/common/enum";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function CreateProfileScreen() {
  const { user, profile, updateProfile, resetStore } = useCreateAccountStore();
  const { email, password } = useLocalSearchParams<{
    email: string;
    password: string;
  }>();
  const { safeReplace } = useSafeNavigation();

  // States
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState<Gender>(Gender.MALE);
  const [birthDate, setBirthDate] = useState(new Date(2000, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);

  const onDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") setShowDatePicker(false);
    if (date) setBirthDate(date);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Error", "Need gallery permissions to upload a photo!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });
    if (!result.canceled) {
      setAvatarUrl(result.assets[0].uri);
    }
  };

  const handleUsernameChange = (text: string) => {
    const filtered = text.replace(/[^a-zA-Z0-9_]/g, "");
    setUsername(filtered.toLowerCase());
  };

  const handleNumberChange = (text: string, setter: (val: string) => void) => {
    const cleanNumber = text.replace(/[^0-9]/g, "");

    setter(cleanNumber);
  };

  const handleCreate = async () => {
    const h = Number(height);
    const w = Number(weight);

    if (h < 100 || h > 250 || w < 30 || w > 300) {
      Alert.alert("Error", "Height or weight values are not valid.");
      return;
    }
    if (username === "") {
      Alert.alert("Error", "Please, choose a username for your profile!");
      return;
    } else {
      updateProfile({
        username,
        bio,
        height: h,
        weight: w,
        gender: gender,
      });
      safeReplace("/home");
    }
  };

  return (
    <AppView
      isTabScreen={false}
      scrollable={true}
      showHeader={true}
      title="Create Profile"
    >
      <View
        style={[
          GlobalStyles.container,
          {
            paddingVertical: SPACING.m,
          },
        ]}
      >
        {/* Avatar Section */}
        <View style={styles.avatarWrapper}>
          <TouchableOpacity
            style={styles.avatarContainer}
            activeOpacity={0.8}
            onPress={pickImage}
          >
            {avatarUrl ? (
              <View>
                <Image source={{ uri: avatarUrl }} style={styles.avatar} />
                {/* Remove Button */}
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => setAvatarUrl(undefined)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="close-circle"
                    size={26}
                    color={COLORS.primary}
                  />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Ionicons name="camera" size={30} color={COLORS.gray} />
              </View>
            )}
          </TouchableOpacity>

          <Text
            style={{
              color: COLORS.primary,
              marginTop: 8,
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            {avatarUrl ? "Change Photo" : "Upload Photo"}
          </Text>
        </View>

        {/* Username */}
        <Text style={styles.fieldLabel}>Username</Text>
        <TextInput
          style={GlobalStyles.primaryInput}
          placeholder="Username"
          placeholderTextColor={COLORS.gray}
          value={username}
          autoCorrect={false}
          autoCapitalize="none"
          onChangeText={handleUsernameChange}
        />

        {/* Gender Selection */}
        <Text style={styles.fieldLabel}>Gender</Text>
        <View
          style={[
            GlobalStyles.tabContainer,
            { marginHorizontal: 0, marginBottom: MARGIN.m },
          ]}
        >
          {[Gender.MALE, Gender.FEMALE].map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                GlobalStyles.tabButton,
                gender === g && GlobalStyles.activeTab,
              ]}
              onPress={() => setGender(g)}
            >
              <Ionicons
                name={g === Gender.MALE ? "male" : "female"}
                size={24}
                color={gender === g ? COLORS.primaryText : COLORS.gray}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Birthdate */}
        <Text style={styles.fieldLabel}>Birthdate</Text>
        <TouchableOpacity
          style={GlobalStyles.primaryInput}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={{ color: COLORS.primaryText }}>
            {birthDate.toLocaleDateString("en-US", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })}
          </Text>
        </TouchableOpacity>

        {/* Calendar Modal */}
        <Modal visible={showDatePicker} transparent={true} animationType="fade">
          <View style={styles.centeredModal}>
            <View style={styles.calendarCard}>
              <DateTimePicker
                value={birthDate}
                mode="date"
                display={Platform.OS === "ios" ? "inline" : "default"}
                themeVariant="dark"
                onChange={onDateChange}
                maximumDate={new Date()}
              />
              <TouchableOpacity
                style={GlobalStyles.primaryButton}
                onPress={() => setShowDatePicker(false)}
              >
                <Text style={GlobalStyles.buttonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Height & Weight */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ flex: 1, marginRight: SPACING.s }}>
            <Text style={styles.fieldLabel}>Height (cm)</Text>
            <TextInput
              style={GlobalStyles.primaryInput}
              keyboardType="numeric"
              placeholder="100 - 250"
              placeholderTextColor={COLORS.gray}
              value={height}
              onChangeText={(t) => handleNumberChange(t, setHeight)}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>Weight (kg)</Text>
            <TextInput
              style={GlobalStyles.primaryInput}
              keyboardType="numeric"
              placeholder="30 - 300"
              placeholderTextColor={COLORS.gray}
              value={weight}
              onChangeText={(t) => handleNumberChange(t, setWeight)}
            />
          </View>
        </View>

        {/* Bio */}
        <Text style={styles.fieldLabel}>Bio</Text>
        <TextInput
          style={[
            GlobalStyles.primaryInput,
            { height: 100, textAlignVertical: "top" },
          ]}
          placeholder="About you..."
          placeholderTextColor={COLORS.gray}
          multiline
          value={bio}
          onChangeText={setBio}
        />

        {/* Finish Button */}
        <TouchableOpacity
          style={[
            GlobalStyles.primaryButton,
            { marginTop: SPACING.l, marginBottom: SPACING.xl },
          ]}
          onPress={() => {
            handleCreate();
          }}
        >
          <Text style={GlobalStyles.buttonText}>Create Profile</Text>
        </TouchableOpacity>
      </View>
    </AppView>
  );
}

const styles = StyleSheet.create({
  fieldLabel: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "bold",
    marginVertical: MARGIN.xs,
    textTransform: "uppercase",
  },
  centeredModal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.85)",
  },
  calendarCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: SPACING.m,
    width: "90%",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatarWrapper: {
    alignSelf: "center",
    marginBottom: 25,
  },
  avatarContainer: {
    alignItems: "center",
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  removeButton: {
    position: "absolute",
    right: -5,
    top: -5,
    backgroundColor: COLORS.background,
    borderRadius: 13,
  },
});
