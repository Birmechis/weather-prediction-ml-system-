import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type ForecastHeaderProps = {
  selectedDuration: string;
  onDurationChange: (duration: string) => void;
  locationName?: string;
};

export default function ForecastHeader({ selectedDuration, onDurationChange, locationName }: ForecastHeaderProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Weather Forecast</Text>
        {locationName && (
          <Text style={styles.locationName}>{locationName}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
  },
  locationName: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  durationButton: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  durationText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
});
