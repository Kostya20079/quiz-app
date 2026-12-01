import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.white,
  },
  content: {
    flex: 2,
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.darkBlue,
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.darkGrey,
  },
});

export default styles;
