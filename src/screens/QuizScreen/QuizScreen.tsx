import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

import { HomeStackParamList } from "../../components/navigation/types";
import { findTest } from "../../data/tests";
import styles from "./QuizScreen.styles";

type Props = NativeStackScreenProps<HomeStackParamList, "Quiz">;

function QuizScreen({ navigation, route }: Props) {
  const test = findTest(route.params.testId);
  const tasks = test?.tasks ?? [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(tasks[0]?.duration ?? 0);

  const currentTask = tasks[currentIndex];

  useEffect(() => {
    if (!currentTask) return;

    setTimeLeft(currentTask.duration);

    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, currentTask]);

  useEffect(() => {
    if (!test || !currentTask || timeLeft > 0) return;

    if (currentIndex + 1 < tasks.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      navigation.replace("Score", {
        testId: test.id,
        score,
        total: tasks.length,
      });
    }
  }, [timeLeft, currentIndex, tasks.length, test, currentTask, navigation, score]);

  if (!test || !currentTask) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Test not found</Text>
      </View>
    );
  }

  const handleAnswer = (isCorrect: boolean) => {
    const gained = isCorrect ? 1 : 0;

    if (currentIndex + 1 < tasks.length) {
      setScore((prev) => prev + gained);
      setCurrentIndex((prev) => prev + 1);
    } else {
      navigation.replace("Score", {
        testId: test.id,
        score: score + gained,
        total: tasks.length,
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.meta}>
          Pytanie {currentIndex + 1} / {tasks.length}
        </Text>
        <Text style={styles.meta}>Punkty: {score}</Text>
        <Text style={styles.timer}>{timeLeft}s</Text>
      </View>

      <Text style={styles.question}>{currentTask.question}</Text>

      <View style={styles.answers}>
        {currentTask.answers.map((answer, index) => (
          <Pressable
            key={`${currentIndex}-${index}`}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.answerButton,
              pressed && styles.pressed,
            ]}
            onPress={() => handleAnswer(answer.isCorrect)}
          >
            <Text style={styles.answerText}>{answer.content}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default QuizScreen;
