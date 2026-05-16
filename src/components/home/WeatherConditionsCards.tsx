import { StyleSheet, Text, View } from "react-native";
import type { WeatherData } from "@/api/client";

interface WeatherConditionsCardsProps {
  weather: WeatherData | null;
}

export default function WeatherConditionsCards({ weather }: WeatherConditionsCardsProps) {
  return (
    <View style={styles.conditionsRow}>
      <View style={styles.conditionCard}>
        <View style={[styles.iconBg, { backgroundColor: "#DBEAFE" }]}>
          <Text style={styles.conditionIcon}>💧</Text>
        </View>
        <Text style={styles.conditionLabel}>Humidity</Text>
        <Text style={styles.conditionValue}>{weather?.humidity || "--"}%</Text>
      </View>

      <View style={styles.conditionCard}>
        <View style={[styles.iconBg, { backgroundColor: "#FED7AA" }]}>
          <Text style={styles.conditionIcon}>💨</Text>
        </View>
        <Text style={styles.conditionLabel}>Wind</Text>
        <Text style={styles.conditionValue}>{weather?.windSpeed || "--"}km/h</Text>
      </View>

      <View style={styles.conditionCard}>
        <View style={[styles.iconBg, { backgroundColor: "#E9D5FF" }]}>
          <Text style={styles.conditionIcon}>🌧️</Text>
        </View>
        <Text style={styles.conditionLabel}>Precipitation</Text>
        <Text style={styles.conditionValue}>{weather?.precipitation || "0"}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  conditionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  conditionCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    width: "31%",
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  conditionIcon: {
    fontSize: 22,
  },
  conditionLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4,
  },
  conditionValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
  },
});
