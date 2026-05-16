import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { RiskDetected } from "@/api/client";

interface RiskAlertCardProps {
  risk: RiskDetected;
  onActionPress?: () => void;
  onMapPress?: () => void;
}

export default function RiskAlertCard({ risk, onActionPress, onMapPress }: RiskAlertCardProps) {
  const getRiskConfig = (type: string) => {
    switch (type) {
      case "flood":
      case "heavy_rain":
        return {
          icon: "🌧️",
          bgColor: "#FFF5F5",
          borderColor: "rgba(255, 200, 200, 0.5)",
          iconBg: "#FECACA",
          badgeColor: "#DC2626",
        };
      case "frost":
        return {
          icon: "❄️",
          bgColor: "#FDF2F8",
          borderColor: "rgba(251, 207, 232, 0.5)",
          iconBg: "#FBCFE8",
          badgeColor: "#BE185D",
        };
      case "heat_stress":
        return {
          icon: "🌡️",
          bgColor: "#FFFBEB",
          borderColor: "rgba(254, 240, 138, 0.5)",
          iconBg: "#FED7AA",
          badgeColor: "#B45309",
        };
      case "wind_damage":
      case "storm":
        return {
          icon: "💨",
          bgColor: "#FFFBEB",
          borderColor: "rgba(254, 240, 138, 0.5)",
          iconBg: "#FED7AA",
          badgeColor: "#B45309",
        };
      case "drought":
        return {
          icon: "🏜️",
          bgColor: "#FFFBEB",
          borderColor: "rgba(254, 240, 138, 0.5)",
          iconBg: "#FED7AA",
          badgeColor: "#B45309",
        };
      default:
        return {
          icon: "⚠️",
          bgColor: "#FFF5F5",
          borderColor: "rgba(255, 200, 200, 0.5)",
          iconBg: "#FECACA",
          badgeColor: "#DC2626",
        };
    }
  };

  const config = getRiskConfig(risk.type);

  return (
    <View style={[styles.alertCard, { backgroundColor: config.bgColor, borderColor: config.borderColor }]}>
      <View style={[styles.iconContainer, { backgroundColor: config.iconBg }]}>
        <Text style={styles.weatherIcon}>{config.icon}</Text>
      </View>
      <View style={styles.badgeContainer}>
        <View style={[styles.urgentBadge, { backgroundColor: config.badgeColor }]}>
          <Text style={styles.urgentText}>{risk.level.toUpperCase()}</Text>
        </View>
        {risk.action_required && (
          <Text style={styles.arrivingTime}>⚡ ACTION REQUIRED</Text>
        )}
      </View>
      <Text style={styles.alertTitle}>{risk.title}</Text>
      <Text style={styles.alertDescription}>{risk.description}</Text>
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.takeActionBtn} onPress={onActionPress}>
          <Text style={styles.takeActionText}>TAKE ACTION</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.viewMapBtn} onPress={onMapPress}>
          <Text style={styles.viewMapText}>VIEW MAP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  alertCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  weatherIcon: {
    fontSize: 30,
  },
  badgeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  urgentBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 10,
  },
  urgentText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  arrivingTime: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "600",
  },
  alertTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 10,
    lineHeight: 28,
  },
  alertDescription: {
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 10,
  },
  takeActionBtn: {
    backgroundColor: "#0369A1",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    flex: 1,
    alignItems: "center",
  },
  takeActionText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  viewMapBtn: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    flex: 1,
    alignItems: "center",
  },
  viewMapText: {
    color: "#374151",
    fontSize: 13,
    fontWeight: "700",
  },
});
