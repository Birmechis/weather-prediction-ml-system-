import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from "react-native";

type AlertType = "flood" | "storm" | "heat" | null;

interface DistrictCardProps {
  name: string;
  value: number;
  unit: string;
  color: string;
  isSelected: boolean;
  alert?: AlertType;
  showAlertIcon?: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export default function DistrictCard({ name, value, unit, color, isSelected, alert, showAlertIcon, onPress, style }: DistrictCardProps) {
  const getAlertIcon = () => {
    if (alert === "flood") return "🌊";
    if (alert === "storm") return "⛈️";
    if (alert === "heat") return "🔥";
    return null;
  };

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: color }, isSelected && styles.selectedCard, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.name}>{name}</Text>
        {showAlertIcon && getAlertIcon() && (
          <Text style={styles.alertIcon}>{getAlertIcon()}</Text>
        )}
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.value}>
          {value}
          <Text style={styles.unit}>{unit}</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 16,
    padding: 16,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedCard: {
    borderWidth: 3,
    borderColor: "#1F2937",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  alertIcon: {
    fontSize: 20,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  value: {
    fontSize: 15,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  unit: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
