import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface MapHeaderProps {
  onRefresh: () => void;
}

export default function MapHeader({ onRefresh }: MapHeaderProps) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>Weather Maps</Text>
        <Text style={styles.subtitle}>Interactive weather visualization for Eastern Hararge region</Text>
      </View>
      <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
        <Text style={styles.refreshIcon}>↻</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    maxWidth: "80%",
  },
  refreshButton: {
    width: 36,
    height: 36,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  refreshIcon: {
    fontSize: 18,
    color: "#0369A1",
  },
});
