import { View, Text, StyleSheet, ScrollView } from "react-native";

type ForecastDay = {
  id: number;
  date: string;
  dayName: string;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  icon: string;
  precipitation: number;
};

type AgriculturalAdvisoryProps = {
  forecastDays: ForecastDay[];
};

type Recommendation = {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
};

export default function AgriculturalAdvisory({ forecastDays }: AgriculturalAdvisoryProps) {
  const rainyDaysCount = forecastDays.filter(day => day.precipitation > 5).length;
  const hasHeavyRain = forecastDays.some(day => day.precipitation > 15);
  const avgTemp = forecastDays.reduce((sum, day) => sum + day.high, 0) / forecastDays.length;
  const avgHumidity = forecastDays.reduce((sum, day) => sum + day.humidity, 0) / forecastDays.length;
  const totalRainfall = forecastDays.reduce((sum, day) => sum + day.precipitation, 0);
  const maxWindSpeed = Math.max(...forecastDays.map(day => day.windSpeed));

  const getRecommendations = (): Recommendation[] => {
    const recommendations: Recommendation[] = [];

    if (hasHeavyRain) {
      recommendations.push({
        title: "Heavy Rain Alert",
        description: "Ensure proper drainage systems. Harvest mature crops before heavy rain. Protect seedlings with mulch.",
        priority: "high"
      });
    }

    if (totalRainfall > 50) {
      recommendations.push({
        title: "High Rainfall Period",
        description: "Monitor for waterlogging. Avoid fertilizer application. Check for fungal diseases in crops.",
        priority: "high"
      });
    } else if (totalRainfall >= 25) {
      recommendations.push({
        title: "Good Rainfall Expected",
        description: "Adequate moisture for most crops. Good opportunity for planting. Monitor soil saturation levels.",
        priority: "medium"
      });
    } else if (totalRainfall >= 10) {
      recommendations.push({
        title: "Moderate Rainfall",
        description: "Supplement with irrigation as needed. Good conditions for established crops. Monitor soil moisture.",
        priority: "low"
      });
    } else {
      recommendations.push({
        title: "Dry Period Ahead",
        description: "Plan irrigation schedule. Apply mulch to retain soil moisture. Consider drought-resistant varieties.",
        priority: "high"
      });
    }

    if (avgTemp > 32) {
      recommendations.push({
        title: "High Temperature Warning",
        description: "Increase irrigation frequency. Provide shade for sensitive crops. Harvest early morning.",
        priority: "high"
      });
    } else if (avgTemp >= 25) {
      recommendations.push({
        title: "Optimal Growing Temperature",
        description: "Ideal for most crops. Good time for planting cereals, vegetables, and legumes.",
        priority: "medium"
      });
    } else if (avgTemp >= 18) {
      recommendations.push({
        title: "Mild Temperature Conditions",
        description: "Suitable for cool-season crops. Good for teff, wheat, and barley. Monitor overnight temperatures.",
        priority: "low"
      });
    } else {
      recommendations.push({
        title: "Cool Weather Advisory",
        description: "Protect frost-sensitive crops. Delay planting warm-season crops. Good for cool-season vegetables.",
        priority: "medium"
      });
    }

    if (avgHumidity > 80) {
      recommendations.push({
        title: "High Humidity Alert",
        description: "Monitor for fungal diseases. Improve air circulation. Apply preventive fungicides if needed.",
        priority: "medium"
      });
    } else if (avgHumidity >= 55) {
      recommendations.push({
        title: "Favorable Humidity Levels",
        description: "Humidity is in a good range for most crops. Maintain regular monitoring for pests and diseases.",
        priority: "low"
      });
    } else if (avgHumidity >= 40) {
      recommendations.push({
        title: "Moderate Humidity",
        description: "Acceptable conditions for most crops. Consider supplemental irrigation for moisture-sensitive varieties.",
        priority: "low"
      });
    } else {
      recommendations.push({
        title: "Low Humidity Notice",
        description: "Increase irrigation. Protect young plants from desiccation. Consider windbreaks.",
        priority: "medium"
      });
    }

    if (maxWindSpeed > 25) {
      recommendations.push({
        title: "Strong Wind Warning",
        description: "Stake tall crops. Secure greenhouse structures. Delay spraying operations.",
        priority: "high"
      });
    } else if (maxWindSpeed > 15) {
      recommendations.push({
        title: "Moderate Wind Advisory",
        description: "Avoid pesticide or fertilizer spraying on windy days. Check crop supports and structures.",
        priority: "low"
      });
    }

    if (rainyDaysCount >= 2 && avgTemp >= 20 && avgTemp <= 30) {
      recommendations.push({
        title: "Ideal Planting Window",
        description: "Good time for sowing maize, sorghum, and teff. Soil moisture is adequate for germination.",
        priority: "medium"
      });
    }

    if (avgHumidity > 70 && avgTemp > 25) {
      recommendations.push({
        title: "Pest Activity Expected",
        description: "Monitor for increased pest activity. Scout fields regularly. Consider integrated pest management.",
        priority: "low"
      });
    }

    return recommendations;
  };

  const recommendations = getRecommendations();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "#DC2626";
      case "medium": return "#F59E0B";
      case "low": return "#10B981";
      default: return "#6B7280";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ML-Based Agricultural Advisory</Text>
      <Text style={styles.subtitle}>Recommendations based on weather predictions</Text>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.advisory}>
          {recommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationCard}>
              <View style={styles.recommendationHeader}>
                <View style={styles.headerText}>
                  <Text style={styles.recommendationTitle}>{rec.title}</Text>
                  <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(rec.priority) }]}>
                    <Text style={styles.priorityText}>{rec.priority.toUpperCase()}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.recommendationDescription}>{rec.description}</Text>
            </View>
          ))}

          {recommendations.length === 0 && (
            <View style={styles.noRecommendations}>
              <Text style={styles.noRecommendationsText}>No specific recommendations at this time</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    maxHeight: 400,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 12,
  },
  scrollView: {
    flex: 1,
  },
  advisory: {
    gap: 12,
  },
  recommendationCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#0369A1",
  },
  recommendationHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 8,
  },
  icon: {
    fontSize: 24,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  priorityBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: "600",
    color: "white",
  },
  recommendationDescription: {
    fontSize: 13,
    color: "#4B5563",
    lineHeight: 18,
  },
  noRecommendations: {
    padding: 20,
    alignItems: "center",
  },
  noRecommendationsText: {
    fontSize: 13,
    color: "#6B7280",
    fontStyle: "italic",
  },
});
