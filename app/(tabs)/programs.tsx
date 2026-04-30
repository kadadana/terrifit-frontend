import AppView from "@/components/AppView";
import ProgramItemCard from "@/components/ProgramItemCard";
import { COLORS } from "@/constants/theme";
import { MOCK_EXPLORE, MOCK_YOURS } from "@/mocks/mocks";
import { GlobalStyles } from "@/styles/globalStyles";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Keyboard,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProgramsScreen() {
  const [activeTab, setActiveTab] = useState<"explore" | "yours">("explore");
  const [searchQuery, setSearchQuery] = useState("");

  const currentList = activeTab === "explore" ? MOCK_EXPLORE : MOCK_YOURS;

  const [isFocused, setIsFocused] = React.useState(false);
  const handleCancel = () => {
    setSearchQuery("");
    setIsFocused(false);
    Keyboard.dismiss();
  };

  const filteredData = currentList.filter(
    (program) =>
      program.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      program.owner.username.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <AppView isTabScreen={true} scrollable={false}>
      <View>
        <View style={GlobalStyles.tabContainer}>
          <TouchableOpacity
            style={[
              GlobalStyles.tabButton,
              activeTab === "explore" && GlobalStyles.activeTab,
            ]}
            onPress={() => setActiveTab("explore")}
          >
            <Text
              style={[
                GlobalStyles.tabText,
                activeTab === "explore" && GlobalStyles.activeTabText,
              ]}
            >
              Explore
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              GlobalStyles.tabButton,
              activeTab === "yours" && GlobalStyles.activeTab,
            ]}
            onPress={() => setActiveTab("yours")}
          >
            <Text
              style={[
                GlobalStyles.tabText,
                activeTab === "yours" && GlobalStyles.activeTabText,
              ]}
            >
              Your Programs
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            GlobalStyles.searchContainer,
            { flexDirection: "row", alignItems: "center" },
          ]}
        >
          <Ionicons
            name="search"
            size={20}
            color={COLORS.gray}
            style={GlobalStyles.searchIcon}
          />
          <TextInput
            style={[GlobalStyles.searchInput, { flex: 1 }]}
            placeholder={
              activeTab === "explore"
                ? "Search new programs"
                : "Search your collection"
            }
            placeholderTextColor={COLORS.gray}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
              if (searchQuery === "") setIsFocused(false);
            }}
          />

          {(isFocused || searchQuery.length > 0) && (
            <TouchableOpacity
              onPress={handleCancel}
              style={{ paddingLeft: 10 }}
            >
              <Ionicons name="close-circle" size={20} color={COLORS.gray} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <ProgramItemCard programItem={item} />
          </View>
        )}
        contentContainerStyle={{
          paddingBottom: Platform.OS === "ios" ? 323 : 20,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: COLORS.gray, fontSize: 16 }}>
              No program found for "{searchQuery}"
            </Text>
          </View>
        )}
      />
    </AppView>
  );
}
