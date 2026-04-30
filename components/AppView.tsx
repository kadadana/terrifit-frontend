import { COLORS } from "@/constants/theme";
import { GlobalStyles } from "@/styles/globalStyles";
import { Platform, ScrollView, StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface AppViewProps {
  children: React.ReactNode;
  isTabScreen: boolean;
  scrollable: boolean;
}
/**
 * AppView Component
 *
 * This is the primary layout wrapper for the TerriFit application.
 * It handles platform-specific (iOS/Android) layout constraints,
 * safe area insets, status bar styling, and dynamic scroll behavior.
 *
 * @param {React.ReactNode} children - The content to be rendered within the view.
 * @param {boolean} isTabScreen - Set to true if the screen is part of a Bottom Tab Navigator.
 * Prevents layout overlapping on iOS devices.
 * @param {boolean} scrollable - Determines if the content should be wrapped in a ScrollView.
 *
 * @example
 * // For a scrollable feed screen inside tabs:
 * <AppView isTabScreen={true} scrollable={true}>
 * <FeedContent />
 * </AppView>
 *
 * @example
 * // For a fixed-position screen without scrolling:
 * <AppView isTabScreen={false} scrollable={false}>
 * <StaticContent />
 * </AppView>
 */
const AppView: React.FC<AppViewProps> = ({
  children,
  isTabScreen = false,
  scrollable = true,
}) => {
  const ContentWrapper = scrollable ? ScrollView : View;
  var injectedChildren;

  if (isTabScreen) {
    if (scrollable) {
      injectedChildren = (
        <ScrollView showsVerticalScrollIndicator={false}>{children}</ScrollView>
      );
    } else {
      injectedChildren = (
        <View>
          <View
            key="app-header-spacer"
            style={{ height: Platform.OS === "ios" ? 100 : 0 }}
          />
          {children}
          <View
            key="app-footer-spacer"
            style={{ height: Platform.OS === "ios" ? 25 : 0 }}
          />
        </View>
      );
    }
  } else {
    if (scrollable) {
      injectedChildren = (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            key="app-header-spacer"
            style={{ height: Platform.OS === "ios" ? 100 : 0 }}
          />
          {children}
          <View
            key="app-footer-spacer"
            style={{ height: Platform.OS === "ios" ? 25 : 0 }}
          />
        </ScrollView>
      );
    } else {
      injectedChildren = (
        <View>
          <View
            key="app-header-spacer"
            style={{ height: Platform.OS === "ios" ? 100 : 0 }}
          />
          {children}
          <View
            key="app-footer-spacer"
            style={{ height: Platform.OS === "ios" ? 25 : 0 }}
          />
        </View>
      );
    }
  }

  if (Platform.OS === "android") {
    return (
      <View
        style={[
          GlobalStyles.container,
          {
            flex: 1,
          },
        ]}
      >
        <StatusBar
          barStyle="light-content"
          backgroundColor={COLORS.background}
          translucent={false}
        />
        <ContentWrapper
          contentContainerStyle={scrollable ? { flexGrow: 1 } : undefined}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ContentWrapper>
      </View>
    );
  }

  if (Platform.OS === "ios") {
    return (
      <SafeAreaView style={GlobalStyles.container} edges={["left", "right"]}>
        {injectedChildren}
      </SafeAreaView>
    );
  }
};
export default AppView;
