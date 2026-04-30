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
    height: "auto",
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: SPACING.xs,
    marginHorizontal: SPACING.m,
    marginTop: MARGIN.m,
  },
  tabButton: {
    flex: 1,
    paddingVertical: SPACING.s,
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
    margin: SPACING.m,
    paddingHorizontal: 12,
    height: 45,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.white,
    fontSize: 16,
  },
});
