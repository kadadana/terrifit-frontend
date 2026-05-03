import AppView from "@/components/AppView";
import { ProfileContent } from "@/components/ProfileContent";
import { MOCK_PROFILE } from "@/mocks/mocks";
import { View } from "react-native";

export default function ProfileScreen() {
  const currentProfile = MOCK_PROFILE;
  return (
    <AppView
      isTabScreen={true}
      scrollable={true}
      showHeader={true}
      title={currentProfile.username}
    >
      <View>
        <ProfileContent profile={currentProfile} isOwnProfile={true} />
      </View>
    </AppView>
  );
}
