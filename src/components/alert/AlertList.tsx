import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from "react-native";
import { WeatherAlert } from "@/types/alert";
import { AlertCard } from "./AlertCard";
import { filterAlerts, AlertType, SeverityType } from "@/utils/alertUtils";

interface AlertListProps {
  alerts: WeatherAlert[];
  loading?: boolean;
  filterType: AlertType;
  filterSeverity: SeverityType;
  title: string;
  emptyMessage: string;
  onClearFilters?: () => void;
  showClearFilters?: boolean;
}

export function AlertList({
  alerts,
  loading = false,
  filterType,
  filterSeverity,
  title,
  emptyMessage,
  onClearFilters,
  showClearFilters = false,
}: AlertListProps) {
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0369A1" />
        <Text style={styles.loadingText}>Loading weather data...</Text>
      </View>
    );
  }

  const filteredAlerts = filterAlerts(alerts, filterType, filterSeverity);

  if (filteredAlerts.length === 0) {
    return (
      <View style={styles.noAlertsContainer}>
        <Text style={styles.noAlertsText}>{emptyMessage}</Text>
        {showClearFilters && onClearFilters && (
          <TouchableOpacity onPress={onClearFilters}>
            <Text style={styles.clearFiltersText}>Clear filters</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return (
    <View style={styles.alertsList}>
      <Text style={styles.title}>
        {title} ({filteredAlerts.length})
      </Text>
      {filteredAlerts.map((alert) => (
        <AlertCard key={alert.id} alert={alert} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  alertsList: {
    gap: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 16,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: "#6B7280",
  },
  noAlertsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  noAlertsText: {
    fontSize: 16,
    color: "#374151",
    textAlign: "center",
    marginBottom: 12,
  },
  clearFiltersText: {
    fontSize: 14,
    color: "#0369A1",
    fontWeight: "600",
  },
});
