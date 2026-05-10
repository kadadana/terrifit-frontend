import { StyleSheet } from "react-native";
import { BORDER_RADIUS, COLORS, MARGIN, SPACING } from "../constants/theme";

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.m,
  },
  title: {
    fontSize: 24,
    paddingVertical: SPACING.m,
    fontWeight: "bold",
    color: COLORS.primaryText,
  },
  primaryInput: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.m,
    padding: SPACING.m,
    marginVertical: MARGIN.s,
    color: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border_dark,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    marginVertical: MARGIN.s,
    padding: SPACING.m,
    borderRadius: BORDER_RADIUS.m,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButton: {
    backgroundColor: COLORS.border,
    marginVertical: MARGIN.s,
    padding: SPACING.m,
    borderRadius: BORDER_RADIUS.m,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: COLORS.primaryText,
    fontSize: 18,
    fontWeight: "bold",
  },
  contentContainer: {
    backgroundColor: COLORS.card,
    borderRadius: SPACING.l,
    marginVertical: MARGIN.m,
    height: 150,
    padding: SPACING.m,
    justifyContent: "center",
  },
  divider: {
    width: "100%",
    height: 2,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.s,
    alignSelf: "center",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    height: 45,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.m,
    margin: MARGIN.m,
  },
  tabButton: {
    flex: 1,
    paddingVertical: SPACING.s,
    paddingHorizontal: SPACING.s,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: COLORS.border,
  },
  tabText: {
    color: COLORS.gray,
    fontWeight: "600",
  },
  activeTabText: {
    color: COLORS.primaryText,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.border_dark,
    borderRadius: 12,
    margin: MARGIN.m,
    paddingHorizontal: SPACING.m,
    height: 45,
  },
  searchIcon: {
    marginRight: MARGIN.s,
  },
  searchInput: {
    flex: 1,
    color: COLORS.white,
    fontSize: 16,
  },
});
