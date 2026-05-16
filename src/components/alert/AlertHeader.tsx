import { StyleSheet, Text, View } from "react-native";

interface AlertHeaderProps {
  userName?: string;
}

export default function AlertHeader({ userName }: AlertHeaderProps) {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.criticalLabel}>CRITICAL UPDATES</Text>
      <Text style={styles.title}>
        Active Farm{"\n"}
        <Text style={styles.riskText}>Risk</Text>{"\n"}
        Notifications
      </Text>
      <Text style={styles.subtitle}>
        Real-time atmospheric insights for your specific Highland micro-climate. Protect your harvest before the storm.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    marginBottom: 24,
  },
  criticalLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#6B7280",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 12,
    lineHeight: 38,
  },
  riskText: {
    color: "#0369A1",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
});
