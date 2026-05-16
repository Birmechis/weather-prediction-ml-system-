import { View, Text, StyleSheet } from "react-native";

type ActivityStatsProps = {
  forecastsViewed: number;
  alertsReceived: number;
  mapViews: number;
  tipsRead: number;
};

export default function ActivityStats({
  forecastsViewed,
  alertsReceived,
  mapViews,
  tipsRead,
}: ActivityStatsProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Your Activity</Text>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📊</Text>
          <Text style={styles.statValue}>{forecastsViewed}</Text>
          <Text style={styles.statLabel}>Forecasts Viewed</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>⚠️</Text>
          <Text style={styles.statValue}>{alertsReceived}</Text>
          <Text style={styles.statLabel}>Alerts Received</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>🗺️</Text>
          <Text style={styles.statValue}>{mapViews}</Text>
          <Text style={styles.statLabel}>Map Views</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💡</Text>
          <Text style={styles.statValue}>{tipsRead}</Text>
          <Text style={styles.statLabel}>Tips Read</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0369A1",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
  },
});
