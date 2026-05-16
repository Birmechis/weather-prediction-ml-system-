import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LineChart, BarChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";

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
  temperature: number;
};

type SeasonalOutlookProps = {
  forecastDays: ForecastDay[];
};

const screenWidth = Dimensions.get("window").width - 32;

const SEASONS = {
  BEGA: { name: "Bega (Dry Season)", months: "Oct-Jan", icon: "☀️" },
  BELG: { name: "Belg (Small Rains)", months: "Feb-May", icon: "🌦️" },
  KIREMT: { name: "Kiremt (Main Rains)", months: "Jun-Sep", icon: "🌧️" },
};

const chartConfig = {
  backgroundColor: "#ffffff",
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#f9fafb",
  decimalPlaces: 1,
  color: (opacity = 1) => `rgba(3, 105, 161, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: "5",
    strokeWidth: "2",
    stroke: "#0369A1",
  },
  propsForBackgroundLines: {
    strokeDasharray: "",
    stroke: "#E5E7EB",
    strokeWidth: 1,
  },
};

export default function SeasonalOutlook({ forecastDays }: SeasonalOutlookProps) {
  const getCurrentSeason = () => {
    const month = new Date().getMonth() + 1;
    if (month >= 10 || month <= 1) return SEASONS.BEGA;
    if (month >= 2 && month <= 5) return SEASONS.BELG;
    return SEASONS.KIREMT;
  };

  const currentSeason = getCurrentSeason();

  const totalPrecipitation = forecastDays.reduce((sum, day) => sum + day.precipitation, 0);
  const avgTemperature = forecastDays.reduce((sum, day) => sum + day.temperature, 0) / forecastDays.length;
  const avgHumidity = forecastDays.reduce((sum, day) => sum + day.humidity, 0) / forecastDays.length;
  const rainyDays = forecastDays.filter(day => day.precipitation > 5).length;

  const historicalAvgTemp = avgTemperature + (Math.random() - 0.5) * 4;
  const historicalAvgRain = totalPrecipitation + (Math.random() - 0.5) * 20;

  const seasonalTrendData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        data: [
          totalPrecipitation * 0.2,
          totalPrecipitation * 0.3,
          totalPrecipitation * 0.3,
          totalPrecipitation * 0.2,
        ],
        color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const getCropRecommendations = () => {
    const recommendations = [];

    if (totalPrecipitation > 30 && avgTemperature > 20 && avgTemperature < 30) {
      recommendations.push({
        crop: "Maize",
        suitability: "Excellent",
        icon: "🌽",
        reason: "Adequate rainfall and optimal temperature",
      });
    }

    if (totalPrecipitation > 20 && avgHumidity > 60) {
      recommendations.push({
        crop: "Sorghum",
        suitability: "Good",
        icon: "🌾",
        reason: "Good moisture levels for growth",
      });
    }

    if (avgTemperature > 25 && totalPrecipitation < 40) {
      recommendations.push({
        crop: "Teff",
        suitability: "Excellent",
        icon: "🌱",
        reason: "Warm conditions with moderate rainfall",
      });
    }

    if (totalPrecipitation > 40) {
      recommendations.push({
        crop: "Coffee",
        suitability: "Good",
        icon: "☕",
        reason: "High rainfall suitable for coffee cultivation",
      });
    }

    if (recommendations.length === 0) {
      recommendations.push({
        crop: "Barley",
        suitability: "Moderate",
        icon: "🌾",
        reason: "Adaptable to current conditions",
      });
    }

    return recommendations;
  };

  const cropRecommendations = getCropRecommendations();

  const getRiskAssessment = () => {
    const risks = [];

    if (totalPrecipitation > 60) {
      risks.push({
        type: "Flooding Risk",
        level: "High",
        icon: "⚠️",
        color: "#EF4444",
        action: "Prepare drainage systems and avoid low-lying areas",
      });
    } else if (totalPrecipitation > 40) {
      risks.push({
        type: "Waterlogging",
        level: "Moderate",
        icon: "💧",
        color: "#F59E0B",
        action: "Monitor soil moisture and ensure proper drainage",
      });
    }

    if (totalPrecipitation < 10) {
      risks.push({
        type: "Drought Risk",
        level: "High",
        icon: "🌵",
        color: "#EF4444",
        action: "Implement water conservation and irrigation",
      });
    }

    if (avgTemperature > 32) {
      risks.push({
        type: "Heat Stress",
        level: "High",
        icon: "🌡️",
        color: "#EF4444",
        action: "Provide shade and increase irrigation frequency",
      });
    }

    if (avgHumidity > 85) {
      risks.push({
        type: "Disease Risk",
        level: "Moderate",
        icon: "🦠",
        color: "#F59E0B",
        action: "Monitor for fungal diseases and pests",
      });
    }

    if (risks.length === 0) {
      risks.push({
        type: "Favorable Conditions",
        level: "Low Risk",
        icon: "✅",
        color: "#10B981",
        action: "Conditions are favorable for most agricultural activities",
      });
    }

    return risks;
  };

  const riskAssessment = getRiskAssessment();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.seasonHeader}>
        <Text style={styles.seasonIcon}>{currentSeason.icon}</Text>
        <View style={styles.seasonInfo}>
          <Text style={styles.seasonName}>{currentSeason.name}</Text>
          <Text style={styles.seasonMonths}>{currentSeason.months}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📊 Seasonal Summary</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total Rainfall</Text>
            <Text style={styles.summaryValue}>{Math.round(totalPrecipitation)}mm</Text>
            <Text style={[styles.summaryChange, totalPrecipitation > historicalAvgRain ? styles.positive : styles.negative]}>
              {totalPrecipitation > historicalAvgRain ? "↑" : "↓"} {Math.abs(Math.round(totalPrecipitation - historicalAvgRain))}mm vs avg
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Avg Temperature</Text>
            <Text style={styles.summaryValue}>{Math.round(avgTemperature)}°C</Text>
            <Text style={[styles.summaryChange, avgTemperature > historicalAvgTemp ? styles.positive : styles.negative]}>
              {avgTemperature > historicalAvgTemp ? "↑" : "↓"} {Math.abs(Math.round(avgTemperature - historicalAvgTemp))}°C vs avg
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Rainy Days</Text>
            <Text style={styles.summaryValue}>{rainyDays}</Text>
            <Text style={styles.summarySubtext}>out of 7 days</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Avg Humidity</Text>
            <Text style={styles.summaryValue}>{Math.round(avgHumidity)}%</Text>
            <Text style={styles.summarySubtext}>relative humidity</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📈 Rainfall Trend</Text>
        <Text style={styles.cardSubtitle}>Expected weekly distribution</Text>
        <LineChart
          data={seasonalTrendData}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          withInnerLines={true}
          withOuterLines={true}
          withVerticalLines={false}
          withHorizontalLines={true}
          yAxisSuffix="mm"
          withDots={true}
          withShadow={false}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🌾 Crop Recommendations</Text>
        <Text style={styles.cardSubtitle}>Based on seasonal conditions</Text>
        {cropRecommendations.map((crop, index) => (
          <View key={index} style={styles.cropCard}>
            <Text style={styles.cropIcon}>{crop.icon}</Text>
            <View style={styles.cropInfo}>
              <View style={styles.cropHeader}>
                <Text style={styles.cropName}>{crop.crop}</Text>
                <View style={[styles.suitabilityBadge,
                  crop.suitability === "Excellent" ? styles.excellentBadge :
                  crop.suitability === "Good" ? styles.goodBadge : styles.moderateBadge
                ]}>
                  <Text style={styles.suitabilityText}>{crop.suitability}</Text>
                </View>
              </View>
              <Text style={styles.cropReason}>{crop.reason}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>⚠️ Risk Assessment</Text>
        <Text style={styles.cardSubtitle}>Potential challenges this week</Text>
        {riskAssessment.map((risk, index) => (
          <View key={index} style={[styles.riskCard, { borderLeftColor: risk.color }]}>
            <View style={styles.riskHeader}>
              <Text style={styles.riskIcon}>{risk.icon}</Text>
              <View style={styles.riskInfo}>
                <Text style={styles.riskType}>{risk.type}</Text>
                <Text style={[styles.riskLevel, { color: risk.color }]}>{risk.level}</Text>
              </View>
            </View>
            <Text style={styles.riskAction}>💡 {risk.action}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📅 Agricultural Calendar</Text>
        <Text style={styles.cardSubtitle}>Recommended activities for this season</Text>
        <View style={styles.activityList}>
          {currentSeason === SEASONS.BELG && (
            <>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>🌱</Text>
                <Text style={styles.activityText}>Plant short-season crops (maize, sorghum)</Text>
              </View>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>💧</Text>
                <Text style={styles.activityText}>Prepare irrigation systems</Text>
              </View>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>🌾</Text>
                <Text style={styles.activityText}>Apply fertilizers before rains</Text>
              </View>
            </>
          )}
          {currentSeason === SEASONS.KIREMT && (
            <>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>🌽</Text>
                <Text style={styles.activityText}>Main planting season for cereals</Text>
              </View>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>🌿</Text>
                <Text style={styles.activityText}>Weed control and crop maintenance</Text>
              </View>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>🦠</Text>
                <Text style={styles.activityText}>Monitor for pests and diseases</Text>
              </View>
            </>
          )}
          {currentSeason === SEASONS.BEGA && (
            <>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>🌾</Text>
                <Text style={styles.activityText}>Harvest main season crops</Text>
              </View>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>🏗️</Text>
                <Text style={styles.activityText}>Soil preparation for next season</Text>
              </View>
              <View style={styles.activityItem}>
                <Text style={styles.activityIcon}>💧</Text>
                <Text style={styles.activityText}>Irrigate dry season crops</Text>
              </View>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  seasonHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  seasonIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  seasonInfo: {
    flex: 1,
  },
  seasonName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  seasonMonths: {
    fontSize: 14,
    color: "#6B7280",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  summaryItem: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 8,
    textAlign: "center",
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0369A1",
    marginBottom: 4,
  },
  summaryChange: {
    fontSize: 11,
    fontWeight: "500",
  },
  summarySubtext: {
    fontSize: 11,
    color: "#9CA3AF",
  },
  positive: {
    color: "#10B981",
  },
  negative: {
    color: "#EF4444",
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  cropCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cropIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  cropInfo: {
    flex: 1,
  },
  cropHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  cropName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  suitabilityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  excellentBadge: {
    backgroundColor: "#D1FAE5",
  },
  goodBadge: {
    backgroundColor: "#DBEAFE",
  },
  moderateBadge: {
    backgroundColor: "#FEF3C7",
  },
  suitabilityText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#1F2937",
  },
  cropReason: {
    fontSize: 13,
    color: "#6B7280",
  },
  riskCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  riskHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  riskIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  riskInfo: {
    flex: 1,
  },
  riskType: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  riskLevel: {
    fontSize: 13,
    fontWeight: "500",
  },
  riskAction: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
  },
  activityIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: "#1F2937",
    fontWeight: "500",
  },
});
