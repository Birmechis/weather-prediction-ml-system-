import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

type MetricType = "temperature" | "rainfall" | "humidity" | "wind" | "alerts";

interface MetricDropdownProps {
  selectedMetric: MetricType;
  onPress: () => void;
}

export default function MetricDropdown({ selectedMetric, onPress }: MetricDropdownProps) {
  const getLabel = () => {
    switch (selectedMetric) {
      case "temperature":
        return "Temperature";
      case "rainfall":
        return "Rainfall";
      case "humidity":
        return "Humidity";
      case "wind":
        return "Wind Speed";
      case "alerts":
        return "Weather Alerts";
      default:
        return "Temperature";
    }
  };

  return (
    <TouchableOpacity style={styles.dropdown} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.label}>{getLabel()}</Text>
      <Text style={styles.arrow}>▼</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },
  arrow: {
    fontSize: 12,
    color: "#6B7280",
  },
});
