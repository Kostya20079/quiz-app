import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { HomeStackParamList } from "../../components/navigation/types";
import { Result } from "../../data/results";
import { findTest } from "../../data/tests";
import buttonStyles from "../../theme/buttons";
import colors from "../../theme/colors";
import styles from "./ScoreScreen.styles";

type Props = NativeStackScreenProps<HomeStackParamList, "Score">;

const RESULTS_KEY = "results";

function ScoreScreen({ navigation, route }: Props) {
  const { testId, score, total } = route.params;
  const test = findTest(testId);
  const [nick, setNick] = useState("");
  const [saved, setSaved] = useState(false);

  const canSave = nick.trim().length > 0 && !saved;

  const handleSave = async () => {
    if (!canSave) return;

    const raw = await AsyncStorage.getItem(RESULTS_KEY);
    const existing: Result[] = raw ? JSON.parse(raw) : [];
    const newResult: Result = {
      id: Date.now().toString(),
      nick: nick.trim(),
      score,
      total,
      type: test?.name ?? testId,
      date: new Date().toISOString().slice(0, 10),
    };

    await AsyncStorage.setItem(
      RESULTS_KEY,
      JSON.stringify([newResult, ...existing])
    );
    setSaved(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{test ? test.name : "Wynik testu"}</Text>
        <Text style={styles.scoreText}>
          {score} / {total}
        </Text>
        <Text style={styles.subtitle}>Zdobyte punkty</Text>

        <TextInput
          style={styles.input}
          placeholder="Podaj pseudonim"
          placeholderTextColor={colors.lightGray}
          value={nick}
          onChangeText={setNick}
          editable={!saved}
        />
      </View>

      <View style={styles.actions}>
        <Pressable
          disabled={!canSave}
          style={({ pressed }) => [
            buttonStyles.bottomButton,
            styles.saveButton,
            !canSave && styles.disabledButton,
            pressed && canSave && buttonStyles.pressed,
          ]}
          onPress={handleSave}
        >
          <Text style={buttonStyles.bottomButtonText}>
            {saved ? "Zapisano" : "Zapisz wynik"}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [pressed && buttonStyles.pressed]}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.linkText}>Wróć do testów</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default ScoreScreen;
