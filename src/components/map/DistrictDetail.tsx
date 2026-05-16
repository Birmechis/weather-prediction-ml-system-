import { View, Text, StyleSheet } from "react-native";
import type { DistrictData, AlertType } from "@/types/weather";

interface DistrictDetailProps {
  district: DistrictData | null;
}

export default function DistrictDetail({ district }: DistrictDetailProps) {
  if (!district) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Select a District</Text>
        <Text style={styles.text}>
          Tap on any district card to view detailed weather information.
        </Text>
      </View>
    );
  }

  const getAlertDisplay = () => {
    if (!district.alert) return null;
    const alertConfig = {
      flood: { icon: "🌊", color: "#3B82F6", label: "Flood Warning" },
      storm: { icon: "⛈️", color: "#8B5CF6", label: "Storm Warning" },
      heat: { icon: "🔥", color: "#EF4444", label: "Heat Warning" },
    };
    const config = alertConfig[district.alert as keyof typeof alertConfig];
    return (
      <View style={[styles.alertBox, { borderColor: config.color }]}>
        <Text style={styles.alertIcon}>{config.icon}</Text>
        <Text style={[styles.alertText, { color: config.color }]}>{config.label}</Text>
      </View>
    );
  };

  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selected District</Text>
      <View style={styles.detailCard}>
        <Text style={styles.districtName}>{district.name}</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailText}>Temperature: {district.temperature}°C</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailText}>Rainfall: {district.rainfall}mm</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailText}>Humidity: {district.humidity}%</Text>
        </View>
        {getAlertDisplay()}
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
  text: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  detailCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    padding: 12,
  },
  districtName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  detailText: {
    fontSize: 13,
    color: "#6B7280",
  },
  alertBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    borderWidth: 1,
  },
  alertIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  alertText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
