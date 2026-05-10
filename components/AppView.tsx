import { COLORS } from "@/constants/theme";
import { GlobalStyles } from "@/styles/globalStyles";
import React from "react";
import { Platform, ScrollView, StatusBar, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppHeader } from "./AppHeader";

interface AppViewProps {
  children: React.ReactNode;
  isTabScreen?: boolean;
  scrollable?: boolean;
  title?: string;
  showHeader?: boolean;
}
/**
 * The core layout wrapper for the TerriFit application.
 * Standardizes page structure including Header integration, StatusBar management,
 * Safe Area insets, and conditional scrolling logic.
 *
 * @component
 * @example
 * ```tsx
 * <AppView title="Dashboard" isTabScreen={true} scrollable={true}>
 * <YourComponent />
 * </AppView>
 * ```
 *
 * @param {AppViewProps} props - Component properties
 * @param {React.ReactNode} props.children - The content to be rendered within the view.
 * @param {boolean} [props.isTabScreen=false] - Indicates if the screen is a root Tab screen.
 * If true, applies specific bottom padding to prevent overlap with the TabBar.
 * @param {boolean} [props.scrollable=true] - Determines whether the content should be
 * wrapped in a `ScrollView`. If false, uses a standard `View` with `flex: 1`.
 * @param {string} [props.title="TerriFit"] - The text displayed in the `AppHeader`.
 * @param {boolean} [props.showHeader=true] - Controls the visibility of the `AppHeader` component.
 *
 * @returns {JSX.Element} A standardized page container.
 */
const AppView: React.FC<AppViewProps> = ({
  children,
  isTabScreen = false,
  scrollable = true,
  title = "TerriFit",
  showHeader = true,
}) => {
  const insets = useSafeAreaInsets();
  const HEADER_CONTENT_HEIGHT = 64;
  const TOTAL_HEADER_HEIGHT = showHeader
    ? insets.top + HEADER_CONTENT_HEIGHT
    : 0;

  const TAB_BAR_HEIGHT = 90;

  const renderHeader = () => {
    if (!showHeader) return null;
    return <AppHeader title={title} />;
  };

  const renderContent = () => (
    <>
      {showHeader && <View style={{ height: TOTAL_HEADER_HEIGHT }} />}

      {children}

      {isTabScreen ? (
        <View style={{ height: Platform.OS === "ios" ? 0 : 20 }} />
      ) : (
        <View style={{ height: insets.bottom }} />
      )}
    </>
  );

  return (
    <View
      style={[
        GlobalStyles.container,
        { flex: 1, backgroundColor: COLORS.background },
      ]}
    >
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {renderHeader()}

      {scrollable ? (
        <ScrollView
          contentInsetAdjustmentBehavior="never"
          automaticallyAdjustContentInsets={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {renderContent()}
          <View
            style={{ height: Platform.OS === "ios" ? TAB_BAR_HEIGHT : 100 }}
          />
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>{renderContent()}</View>
      )}
    </View>
  );
};

export default AppView;
