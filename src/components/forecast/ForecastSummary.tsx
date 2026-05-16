import { View, Text, StyleSheet } from "react-native";

type SummaryData = {
  avgHigh: number;
  avgLow: number;
  totalRain: number;
  rainyDays: number;
};

type ForecastSummaryProps = {
  summary: SummaryData;
};

export default function ForecastSummary({ summary }: ForecastSummaryProps) {
  const getRainStatus = () => {
    if (summary.totalRain > 50) return { text: "Very Wet", color: "#DC2626" };
    if (summary.totalRain > 25) return { text: "Wet", color: "#F59E0B" };
    if (summary.totalRain > 10) return { text: "Moderate", color: "#3B82F6" };
    return { text: "Dry", color: "#10B981" };
  };

  const getTempStatus = () => {
    if (summary.avgHigh > 32) return { text: "Very Hot", color: "#DC2626" };
    if (summary.avgHigh > 28) return { text: "Hot", color: "#F59E0B" };
    if (summary.avgHigh > 22) return { text: "Warm", color: "#10B981" };
    if (summary.avgHigh > 18) return { text: "Mild", color: "#3B82F6" };
    return { text: "Cool", color: "#6366F1" };
  };

  const rainStatus = getRainStatus();
  const tempStatus = getTempStatus();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>ML Forecast Summary</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>7-Day Outlook</Text>
        </View>
      </View>
      
      <View style={styles.statusCards}>
        <View style={[styles.statusCard, { borderLeftColor: tempStatus.color }]}>
          <Text style={styles.statusLabel}>Temperature</Text>
          <Text style={[styles.statusValue, { color: tempStatus.color }]}>{tempStatus.text}</Text>
        </View>
        <View style={[styles.statusCard, { borderLeftColor: rainStatus.color }]}>
          <Text style={styles.statusLabel}>Rainfall</Text>
          <Text style={[styles.statusValue, { color: rainStatus.color }]}>{rainStatus.text}</Text>
        </View>
      </View>

      <View style={styles.divider} />
      
      <View style={styles.grid}>
        <View style={styles.item}>
          <View style={styles.itemIcon}>
            <Text style={styles.icon}>🌡️</Text>
          </View>
          <View style={styles.itemContent}>
            <Text style={styles.label}>Avg High</Text>
            <Text style={styles.value}>{summary.avgHigh}°C</Text>
          </View>
        </View>
        
        <View style={styles.item}>
          <View style={styles.itemIcon}>
            <Text style={styles.icon}>❄️</Text>
          </View>
          <View style={styles.itemContent}>
            <Text style={styles.label}>Avg Low</Text>
            <Text style={styles.value}>{summary.avgLow}°C</Text>
          </View>
        </View>
        
        <View style={styles.item}>
          <View style={styles.itemIcon}>
            <Text style={styles.icon}>💧</Text>
          </View>
          <View style={styles.itemContent}>
            <Text style={styles.label}>Total Rain</Text>
            <Text style={styles.value}>{summary.totalRain}mm</Text>
          </View>
        </View>
        
        <View style={styles.item}>
          <View style={styles.itemIcon}>
            <Text style={styles.icon}>🌧️</Text>
          </View>
          <View style={styles.itemContent}>
            <Text style={styles.label}>Rainy Days</Text>
            <Text style={styles.value}>{summary.rainyDays} days</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  badge: {
    backgroundColor: "#0369A1",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "white",
  },
  statusCards: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  statusCard: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    padding: 10,
    borderLeftWidth: 3,
  },
  statusLabel: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 14,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginBottom: 12,
  },
  grid: {
    gap: 10,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  itemIcon: {
    width: 32,
    height: 32,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 16,
  },
  itemContent: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    color: "#6B7280",
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
});
