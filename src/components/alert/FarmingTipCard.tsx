import { StyleSheet, Text, View } from "react-native";

interface FarmingTipCardProps {
  tip: string;
}

export default function FarmingTipCard({ tip }: FarmingTipCardProps) {
  return (
    <View style={styles.tipCard}>
      <View style={styles.tipIconContainer}>
        <Text style={styles.tipIcon}>🍃</Text>
      </View>
      <Text style={styles.tipTitle}>Sustainable Farming Tip</Text>
      <Text style={styles.tipDescription}>{tip}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tipCard: {
    backgroundColor: "#0369A1",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderColor: "transparent",
  },
  tipIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 20,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  tipDescription: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    lineHeight: 20,
  },
});
