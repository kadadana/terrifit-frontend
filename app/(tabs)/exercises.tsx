import AppView from "@/components/AppView";
import ExerciseItemCard from "@/components/ExerciseItem";
import { COLORS } from "@/constants/theme";
import { MOCK_EXERCISES } from "@/mocks/mocks";
import { GlobalStyles } from "@/styles/globalStyles";
import { MuscleGroup } from "@/types/common/enum";
import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Keyboard,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ExercisesScreen() {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup>(
    MuscleGroup.ALL,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleCancel = () => {
    setSearchQuery("");
    setIsFocused(false);
    Keyboard.dismiss();
  };

  const filteredData = useMemo(() => {
    return MOCK_EXERCISES.filter((exercise) => {
      const matchesMuscle =
        selectedMuscle === MuscleGroup.ALL ||
        exercise.muscleGroup.toLowerCase() === selectedMuscle.toLowerCase();

      const matchesSearch =
        exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exercise.muscleGroup
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        exercise.type.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesMuscle && matchesSearch;
    });
  }, [selectedMuscle, searchQuery]);

  return (
    <AppView
      isTabScreen={true}
      scrollable={false}
      showHeader={true}
      title="Exercises"
    >
      <View>
        <View style={GlobalStyles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color={COLORS.gray}
            style={GlobalStyles.searchIcon}
          />
          <TextInput
            style={[GlobalStyles.searchInput, { flex: 1 }]}
            placeholder={"Search an exercise"}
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

        <View style={GlobalStyles.tabContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              alignItems: "stretch",
            }}
          >
            {Object.values(MuscleGroup).map((muscle) => {
              const isActive = selectedMuscle === muscle;
              return (
                <TouchableOpacity
                  key={muscle}
                  activeOpacity={0.7}
                  onPress={() => setSelectedMuscle(muscle)}
                  style={[
                    GlobalStyles.tabButton,
                    isActive && GlobalStyles.activeTab,
                    { width: 120 },
                  ]}
                >
                  <Text
                    style={[
                      GlobalStyles.tabText,
                      isActive && GlobalStyles.activeTabText,
                    ]}
                  >
                    {muscle.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <ExerciseItemCard exerciseItem={item} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={() => (
          <View style={{ height: Platform.OS === "ios" ? 90 : 100 }} />
        )}
        ListEmptyComponent={() => (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: COLORS.gray, fontSize: 16 }}>
              No exercise found.
            </Text>
          </View>
        )}
      />
    </AppView>
  );
}
