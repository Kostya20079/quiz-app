import { StyleSheet } from "react-native";
import colors from "./colors";

const buttonStyles = StyleSheet.create({
  bottomButton: {
    marginTop: "auto",
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: colors.darkBlue,
    padding: 14,
  },
  bottomButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});

export default buttonStyles;
