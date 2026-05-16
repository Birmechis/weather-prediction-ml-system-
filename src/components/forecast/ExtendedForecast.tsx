import { View, Text, StyleSheet, ScrollView } from "react-native";

type ForecastDay = {
  id: number;
  date: string;
  dayName: string;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  icon: string;
  precipitation: number;
};

type ExtendedForecastProps = {
  forecastDays: ForecastDay[];
};

export default function ExtendedForecast({ forecastDays }: ExtendedForecastProps) {
  const getRainColor = (precipitation: number) => {
    if (precipitation >= 15) return "#DC2626";
    if (precipitation >= 5) return "#F59E0B";
    if (precipitation >= 2) return "#3B82F6";
    return "#10B981";
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>ML-Based Extended Forecast</Text>
        <Text style={styles.subtitle}>Predictions from trained weather model</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.forecastContainer}>
          {forecastDays.map((day) => (
            <View key={day.id} style={styles.dayCard}>
              <Text style={styles.dayName}>{day.dayName}</Text>
              <Text style={styles.date}>{day.date}</Text>
              
              <Text style={styles.icon}>{day.icon}</Text>
              <Text style={styles.condition}>{day.condition}</Text>
              
              <View style={styles.temperature}>
                <Text style={styles.high}>{day.high}°</Text>
                <Text style={styles.low}>{day.low}°</Text>
              </View>
              
              <View style={styles.divider} />
              
              <View style={styles.details}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Humidity</Text>
                  <Text style={styles.detailValue}>💧 {day.humidity}%</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Wind</Text>
                  <Text style={styles.detailValue}>💨 {day.windSpeed}km/h</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Rain</Text>
                  <Text style={[styles.detailValue, { color: getRainColor(day.precipitation) }]}>
                    🌧️ {day.precipitation}mm
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  forecastContainer: {
    flexDirection: "row",
    gap: 12,
  },
  dayCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    minWidth: 140,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dayName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 12,
  },
  icon: {
    fontSize: 40,
    marginBottom: 4,
  },
  condition: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 12,
    textAlign: "center",
    fontWeight: "500",
  },
  temperature: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  high: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  low: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#E5E7EB",
    marginBottom: 12,
  },
  details: {
    width: "100%",
    gap: 6,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 11,
    color: "#1F2937",
    fontWeight: "600",
  },
});
