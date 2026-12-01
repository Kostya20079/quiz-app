import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 20,
  },
  test: {
    gap: 6,
    borderRadius: 12,
    backgroundColor: colors.whiteSmose,
    padding: 16,
  },
  pressed: {
    opacity: 0.7,
  },
  testName: {
    color: colors.lightGray,
    fontSize: 18,
    fontWeight: "700",
  },
  description: {
    color: colors.darkGrey,
    fontSize: 14,
  },
  count: {
    color: colors.lightGray,
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    marginTop: "auto",
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: colors.darkBlue,
    padding: 14,
  },
  footerText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default styles;
