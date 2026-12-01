import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  listContent: {
    padding: 20,
    gap: 12,
    flexGrow: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: colors.whiteSmose,
    padding: 16,
  },
  rowLeft: {
    gap: 4,
    flex: 1,
  },
  nick: {
    color: colors.darkGrey,
    fontSize: 16,
    fontWeight: "700",
  },
  type: {
    color: colors.lightGray,
    fontSize: 14,
  },
  rowRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  score: {
    color: colors.darkBlue,
    fontSize: 16,
    fontWeight: "700",
  },
  date: {
    color: colors.lightGray,
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: colors.lightGray,
    fontSize: 16,
  },
});

export default styles;
