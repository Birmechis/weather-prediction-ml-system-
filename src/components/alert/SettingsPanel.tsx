import { View, Text, TextInput, TouchableOpacity, Alert as RNAlert, StyleSheet } from "react-native";
import { AlertThresholds } from "@/types/alert";

interface SettingsPanelProps {
  thresholds: AlertThresholds;
  onThresholdsChange: (thresholds: AlertThresholds) => void;
}

export function SettingsPanel({ thresholds, onThresholdsChange }: SettingsPanelProps) {
  const handleSave = () => {
    RNAlert.alert("Success", "Alert thresholds saved successfully!", [{ text: "OK" }]);
  };

  const updateThreshold = (key: keyof AlertThresholds, value: string) => {
    onThresholdsChange({ ...thresholds, [key]: value });
  };

  return (
    <View style={styles.settingsContainer}>
      <View style={styles.settingsHeader}>
        <Text style={styles.settingsTitle}>Alert Thresholds</Text>
        <Text style={styles.settingsSubtitle}>Set custom thresholds for weather alerts</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>High Temperature Alert (°C)</Text>
        <TextInput
          style={styles.input}
          value={thresholds.highTemp}
          onChangeText={(value) => updateThreshold("highTemp", value)}
          keyboardType="numeric"
          placeholder="35"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Low Temperature Alert (°C)</Text>
        <TextInput
          style={styles.input}
          value={thresholds.lowTemp}
          onChangeText={(value) => updateThreshold("lowTemp", value)}
          keyboardType="numeric"
          placeholder="10"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Heavy Rainfall Alert (mm/day)</Text>
        <TextInput
          style={styles.input}
          value={thresholds.heavyRainfall}
          onChangeText={(value) => updateThreshold("heavyRainfall", value)}
          keyboardType="numeric"
          placeholder="40"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>High Wind Alert (km/h)</Text>
        <TextInput
          style={styles.input}
          value={thresholds.highWind}
          onChangeText={(value) => updateThreshold("highWind", value)}
          keyboardType="numeric"
          placeholder="60"
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Thresholds</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  settingsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
  },
  settingsHeader: {
    marginBottom: 24,
  },
  settingsTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  settingsSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#1F2937",
  },
  saveButton: {
    backgroundColor: "#0369A1",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    marginTop: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
