import { View, Text, StyleSheet } from "react-native";

interface RegionalSummaryProps {
  avgTemp: number;
  totalRainfall: number;
  avgHumidity: number;
  activeAlerts: number;
  districtsMonitored: number;
}

export default function RegionalSummary({
  avgTemp,
  totalRainfall,
  avgHumidity,
  activeAlerts,
  districtsMonitored,
}: RegionalSummaryProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Regional Summary</Text>
      <View style={styles.grid}>
        <View style={styles.item}>
          <Text style={styles.label}>Avg Temperature</Text>
          <Text style={styles.value}>{avgTemp}°C</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Total Rainfall</Text>
          <Text style={styles.value}>{totalRainfall}mm</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Active Alerts</Text>
          <View style={styles.alertContainer}>
            <Text style={styles.value}>{activeAlerts}</Text>
            {activeAlerts > 0 && <View style={styles.alertBadge} />}
          </View>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Districts Monitored</Text>
          <Text style={styles.value}>{districtsMonitored}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  item: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    padding: 12,
  },
  label: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  alertContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  alertBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
  },
});
