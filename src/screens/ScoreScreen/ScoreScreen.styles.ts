import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  title: {
    color: colors.darkBlue,
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  scoreText: {
    color: colors.darkGrey,
    fontSize: 32,
    fontWeight: "700",
  },
  subtitle: {
    color: colors.lightGray,
    fontSize: 16,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: colors.darkGrey,
    backgroundColor: colors.white,
    marginTop: 8,
  },
  actions: {
    gap: 14,
    alignItems: "center",
  },
  saveButton: {
    width: "100%",
    marginTop: 0,
  },
  disabledButton: {
    opacity: 0.6,
  },
  linkText: {
    color: colors.darkBlue,
    fontSize: 16,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

export default styles;
