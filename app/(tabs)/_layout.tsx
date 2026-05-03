import { COLORS } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function TabLayout() {
  if (Platform.OS === "android") {
    const router = useRouter();
    return (
      <Tabs
        tabBar={(props) => (
          <View style={styles.tabContainer}>
            {props.state.routes.map((route, index) => {
              const isFocused = props.state.index === index;

              const onPress = () => {
                router.replace(`/(tabs)/${route.name}` as any);
              };

              const icons: any = {
                home: "fitness",
                programs: "walk",
                exercises: "basketball",
                profile: "person",
              };

              return (
                <TouchableOpacity
                  key={route.name}
                  onPress={onPress}
                  style={styles.tabButton}
                >
                  <Ionicons
                    name={icons[route.name]}
                    size={isFocused ? 28 : 22}
                    color={isFocused ? COLORS.primary : COLORS.gray}
                  />
                  <Text
                    style={[
                      styles.tabLabel,
                      {
                        color: isFocused ? COLORS.primary : COLORS.gray,
                      },
                    ]}
                  >
                    {route.name.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="programs" />
        <Tabs.Screen name="exercises" />
        <Tabs.Screen name="profile" />
      </Tabs>
    );
  }

  return (
    <NativeTabs iconColor={COLORS.primary}>
      <NativeTabs.Trigger name="home">
        <Label>Home</Label>
        <Icon sf="house.fill" drawable="ic_home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="programs">
        <Icon sf="dumbbell.fill" drawable="ic_workout" />
        <Label>Programs</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="exercises">
        <Icon
          sf="figure.strengthtraining.traditional"
          drawable="ic_exercises"
        />
        <Label>Exercises</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <Icon sf="person.circle.fill" drawable="ic_profile" />
        <Label>Profile</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.background,
    height: Platform.OS === "ios" ? 90 : 70,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: Platform.OS === "ios" ? 25 : 10,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "bold",
    marginTop: 4,
  },
});
