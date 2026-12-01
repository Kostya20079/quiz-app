import { Pressable, Text, View } from "react-native";
import buttonStyles from "../../theme/buttons";
import styles from "./WelcomeScreen.styles";

type WelcomeScreenProps = {
  onAccept: () => void;
};

function WelcomeScreen({ onAccept }: WelcomeScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Zanim zaczniemy</Text>
        <Text style={styles.message}>
          Aplikacja przechowuje wyniki quizów wyłącznie na tym urządzeniu. Wynik
          zawiera podany pseudonim, liczbę punktów i nazwę testu.
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          buttonStyles.bottomButton,
          pressed && buttonStyles.pressed,
        ]}
        onPress={onAccept}
      >
        <Text style={buttonStyles.bottomButtonText}>Akceptuję</Text>
      </Pressable>
    </View>
  );
}

export default WelcomeScreen;
