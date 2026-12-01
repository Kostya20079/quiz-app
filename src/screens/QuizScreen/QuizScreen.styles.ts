import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 20,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  meta: {
    color: colors.lightGray,
    fontSize: 15,
    fontWeight: "600",
  },
  timer: {
    color: colors.darkBlue,
    fontSize: 16,
    fontWeight: "700",
  },
  title: {
    color: colors.darkGrey,
    fontSize: 22,
    fontWeight: "700",
  },
  question: {
    color: colors.darkGrey,
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 28,
  },
  answers: {
    gap: 10,
  },
  answerButton: {
    borderRadius: 10,
    backgroundColor: colors.whiteSmose,
    padding: 16,
  },
  answerText: {
    color: colors.darkGrey,
    fontSize: 16,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});

export default styles;
