import { View, Text, StyleSheet, Switch } from "react-native";

type PreferencesSectionProps = {
  notificationsEnabled: boolean;
  weatherAlertsEnabled: boolean;
  darkModeEnabled: boolean;
  onNotificationsChange: (value: boolean) => void;
  onWeatherAlertsChange: (value: boolean) => void;
  onDarkModeChange: (value: boolean) => void;
};

export default function PreferencesSection({
  notificationsEnabled,
  weatherAlertsEnabled,
  darkModeEnabled,
  onNotificationsChange,
  onWeatherAlertsChange,
  onDarkModeChange,
}: PreferencesSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Preferences</Text>

      <View style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>🔔 Push Notifications</Text>
            <Text style={styles.settingDescription}>Receive alerts and updates</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={onNotificationsChange}
            trackColor={{ false: "#D1D5DB", true: "#93C5FD" }}
            thumbColor={notificationsEnabled ? "#0369A1" : "#F3F4F6"}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>⚠️ Weather Alerts</Text>
            <Text style={styles.settingDescription}>
              Get notified about severe weather
            </Text>
          </View>
          <Switch
            value={weatherAlertsEnabled}
            onValueChange={onWeatherAlertsChange}
            trackColor={{ false: "#D1D5DB", true: "#93C5FD" }}
            thumbColor={weatherAlertsEnabled ? "#0369A1" : "#F3F4F6"}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>🌙 Dark Mode</Text>
            <Text style={styles.settingDescription}>Use dark theme (Coming soon)</Text>
          </View>
          <Switch
            value={darkModeEnabled}
            onValueChange={onDarkModeChange}
            disabled={true}
            trackColor={{ false: "#D1D5DB", true: "#93C5FD" }}
            thumbColor="#D1D5DB"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
  },
  settingsCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: "#6B7280",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
  },
});
