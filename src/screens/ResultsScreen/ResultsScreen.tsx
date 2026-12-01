import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";

import { Result } from "../../data/results";
import styles from "./ResultsScreen.styles";

const RESULTS_KEY = "results";

function ResultsScreen() {
  const [results, setResults] = useState<Result[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadResults = useCallback(async () => {
    const raw = await AsyncStorage.getItem(RESULTS_KEY);
    setResults(raw ? JSON.parse(raw) : []);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadResults();
    }, [loadResults])
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await loadResults();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Brak wyników do wyświetlenia.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.nick}>{item.nick}</Text>
              <Text style={styles.type}>{item.type}</Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.score}>
                {item.score} / {item.total}
              </Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

export default ResultsScreen;
