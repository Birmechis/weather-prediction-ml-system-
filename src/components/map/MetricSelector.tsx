import { Modal, TouchableOpacity, View, Text, StyleSheet } from "react-native";

type MetricType = "temperature" | "rainfall" | "humidity" | "wind" | "alerts";

interface MetricSelectorProps {
  selectedMetric: MetricType;
  visible: boolean;
  onClose: () => void;
  onSelect: (metric: MetricType) => void;
}

export default function MetricSelector({ selectedMetric, visible, onClose, onSelect }: MetricSelectorProps) {
  const metrics: { value: MetricType; label: string }[] = [
    { value: "temperature", label: "Temperature" },
    { value: "rainfall", label: "Rainfall" },
    { value: "humidity", label: "Humidity" },
    { value: "wind", label: "Wind Speed" },
    { value: "alerts", label: "Weather Alerts" },
  ];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.content}>
          <Text style={styles.title}>Select Metric</Text>
          {metrics.map((metric) => (
            <TouchableOpacity
              key={metric.value}
              style={[styles.option, selectedMetric === metric.value && styles.optionSelected]}
              onPress={() => {
                onSelect(metric.value);
                onClose();
              }}
            >
              <Text
                style={[styles.optionText, selectedMetric === metric.value && styles.optionTextSelected]}
              >
                {metric.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    width: "85%",
    maxWidth: 320,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },
  option: {
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: "#F9FAFB",
  },
  optionSelected: {
    backgroundColor: "#0369A1",
  },
  optionText: {
    fontSize: 15,
    color: "#1F2937",
    fontWeight: "500",
  },
  optionTextSelected: {
    color: "#FFFFFF",
  },
});
