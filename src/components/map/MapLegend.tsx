import { View, Text, StyleSheet } from "react-native";

interface MapLegendProps {
  selectedMetric: "temperature" | "rainfall" | "humidity" | "wind" | "alerts";
}

export default function MapLegend({ selectedMetric }: MapLegendProps) {
  const getLegendItems = () => {
    if (selectedMetric === "temperature") {
      return [
        { color: "#3B82F6", label: "<24°C" },
        { color: "#F59E0B", label: "24-28°C" },
        { color: "#EF4444", label: "28-32°C" },
        { color: "#991B1B", label: ">32°C" },
      ];
    } else if (selectedMetric === "rainfall") {
      return [
        { color: "#3B82F6", label: "<10mm" },
        { color: "#F59E0B", label: "10-20mm" },
        { color: "#EF4444", label: "20-30mm" },
        { color: "#991B1B", label: ">30mm" },
      ];
    } else if (selectedMetric === "alerts") {
      return [
        { color: "#3B82F6", label: "Flood" },
        { color: "#8B5CF6", label: "Storm" },
        { color: "#EF4444", label: "Heat" },
        { color: "#E5E7EB", label: "No Alert" },
      ];
    }
    return [
      { color: "#3B82F6", label: "Low" },
      { color: "#F59E0B", label: "Moderate" },
      { color: "#EF4444", label: "High" },
      { color: "#991B1B", label: "Very High" },
    ];
  };

  const items = getLegendItems();

  return (
    <View style={styles.legend}>
      <Text style={styles.title}>Legend</Text>
      <View style={styles.legendItems}>
        {items.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.colorBox, { backgroundColor: item.color }]} />
            <Text style={styles.label}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
  },
  legendItems: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  colorBox: {
    width: 14,
    height: 14,
    borderRadius: 3,
  },
  label: {
    fontSize: 12,
    color: "#6B7280",
  },
});
