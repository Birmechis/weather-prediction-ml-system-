import { View, Text, StyleSheet } from "react-native";

export default function AboutMap() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About This Map</Text>
      <Text style={styles.text}>
        This interactive map displays real-time weather data across Eastern Hararge districts. 
        Data is updated every hour from local weather stations and satellite imagery.
      </Text>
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
    marginBottom: 8,
  },
  text: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
});
