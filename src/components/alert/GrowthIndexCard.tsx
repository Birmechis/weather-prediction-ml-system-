import { StyleSheet, Text, View } from "react-native";

interface GrowthIndexCardProps {
  percentage: number;
  description: string;
}

export default function GrowthIndexCard({ percentage, description }: GrowthIndexCardProps) {
  return (
    <View style={styles.growthCard}>
      <View style={styles.growthContent}>
        <View style={styles.percentageCircle}>
          <Text style={styles.percentageText}>{percentage}%</Text>
        </View>
        <View style={styles.growthTextContainer}>
          <Text style={styles.growthTitle}>Growth Index</Text>
          <Text style={styles.growthDescription}>{description}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  growthCard: {
    backgroundColor: "#16A34A",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderColor: "transparent",
    overflow: "hidden",
  },
  growthContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  percentageCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  percentageText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  growthTextContainer: {
    flex: 1,
  },
  growthTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  growthDescription: {
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
    lineHeight: 18,
  },
});
