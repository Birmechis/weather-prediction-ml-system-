import { StyleSheet, Text, View } from "react-native";
import type { RiskSummary } from "@/api/client";

interface WeatherSnapshotProps {
  riskData: RiskSummary | null;
}

export default function WeatherSnapshot({ riskData }: WeatherSnapshotProps) {
  if (!riskData) {
    return null;
  }

  return (
    <View style={styles.snapshotCard}>
      <Text style={styles.snapshotTitle}>Weather Data Snapshot</Text>
      <View style={styles.snapshotGrid}>
        <View style={styles.snapshotItem}>
          <Text style={styles.snapshotValue}>{riskData.weather_snapshot.temperature.toFixed(1)}°C</Text>
          <Text style={styles.snapshotLabel}>Temperature</Text>
        </View>
        <View style={styles.snapshotItem}>
          <Text style={styles.snapshotValue}>{riskData.weather_snapshot.humidity}%</Text>
          <Text style={styles.snapshotLabel}>Humidity</Text>
        </View>
        <View style={styles.snapshotItem}>
          <Text style={styles.snapshotValue}>{riskData.weather_snapshot.wind_speed.toFixed(1)} m/s</Text>
          <Text style={styles.snapshotLabel}>Wind Speed</Text>
        </View>
        <View style={styles.snapshotItem}>
          <Text style={styles.snapshotValue}>
            {riskData.weather_snapshot.rain_1h !== null ? `${riskData.weather_snapshot.rain_1h.toFixed(1)}mm` : "0mm"}
          </Text>
          <Text style={styles.snapshotLabel}>Rain (1h)</Text>
        </View>
      </View>
      <Text style={styles.lastUpdated}>Last updated: {new Date(riskData.timestamp).toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  snapshotCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  snapshotTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },
  snapshotGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  snapshotItem: {
    alignItems: "center",
    flex: 1,
  },
  snapshotValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0369A1",
    marginBottom: 4,
  },
  snapshotLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  lastUpdated: {
    fontSize: 11,
    color: "#9CA3AF",
    textAlign: "center",
  },
});
