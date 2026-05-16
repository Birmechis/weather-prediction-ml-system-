import { View, Text, StyleSheet, Dimensions, ScrollView, Platform } from "react-native";
import { LineChart, BarChart } from "react-native-chart-kit";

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

type DetailedChartsProps = {
  forecastDays: ForecastDay[];
};

const screenWidth = Dimensions.get("window").width - 32;

const baseChartConfig = {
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
  propsForLabels: {
    fontSize: 11,
    fontWeight: "500",
  },
};

export default function DetailedCharts({ forecastDays }: DetailedChartsProps) {
  if (!forecastDays || forecastDays.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No forecast data available</Text>
      </View>
    );
  }

  const labels = forecastDays.map(day => {
    if (day.dayName === "Today") return "Today";
    if (day.dayName === "Tomorrow") return "Tmrw";
    return day.dayName;
  });

  const temperatureData = {
    labels,
    datasets: [
      {
        data: forecastDays.map(day => day.temperature),
        color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
        strokeWidth: 3,
      },
    ],
    legend: ["Temperature"],
  };

  const precipitationData = {
    labels,
    datasets: [
      {
        data: forecastDays.map(day => Math.max(0.1, day.precipitation)),
      },
    ],
  };

  const humidityData = {
    labels,
    datasets: [
      {
        data: forecastDays.map(day => day.humidity),
        color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const windSpeedData = {
    labels,
    datasets: [
      {
        data: forecastDays.map(day => day.windSpeed),
        color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const avgTemp = forecastDays.reduce((sum, d) => sum + d.temperature, 0) / forecastDays.length;
  const maxTemp = Math.max(...forecastDays.map(d => d.temperature));
  const minTemp = Math.min(...forecastDays.map(d => d.temperature));
  const totalPrecip = forecastDays.reduce((sum, d) => sum + d.precipitation, 0);
  const maxPrecip = Math.max(...forecastDays.map(d => d.precipitation));
  const avgHumidity = forecastDays.reduce((sum, d) => sum + d.humidity, 0) / forecastDays.length;
  const maxWindSpeed = Math.max(...forecastDays.map(d => d.windSpeed));
  const avgWindSpeed = forecastDays.reduce((sum, d) => sum + d.windSpeed, 0) / forecastDays.length;

  const getTempAlert = () => {
    if (maxTemp > 35) {
      return `⚠️ Extreme heat expected (${Math.round(maxTemp)}°C). Ensure adequate irrigation and shade for crops.`;
    } else if (maxTemp > 30) {
      return `🌡️ High temperatures predicted (${Math.round(maxTemp)}°C). Monitor soil moisture levels closely.`;
    } else if (minTemp < 10) {
      return `❄️ Cold temperatures expected (${Math.round(minTemp)}°C). Protect sensitive crops from frost.`;
    } else if (avgTemp > 25) {
      return `☀️ Warm conditions (avg ${Math.round(avgTemp)}°C). Good for most crop growth.`;
    } else {
      return `🌤️ Moderate temperatures (avg ${Math.round(avgTemp)}°C). Ideal for most agricultural activities.`;
    }
  };

  const getPrecipAlert = () => {
    if (totalPrecip > 50) {
      return `⛈️ Heavy rainfall expected (${Math.round(totalPrecip)}mm total). Risk of flooding and soil erosion.`;
    } else if (totalPrecip > 25) {
      return `🌧️ Significant rainfall predicted (${Math.round(totalPrecip)}mm total). Good for water storage.`;
    } else if (maxPrecip > 15) {
      return `💧 Moderate rain expected (max ${Math.round(maxPrecip)}mm). Delay spraying activities.`;
    } else if (totalPrecip > 5) {
      return `🌦️ Light rainfall predicted (${Math.round(totalPrecip)}mm total). Beneficial for crops.`;
    } else {
      return `☀️ Minimal rainfall expected (${Math.round(totalPrecip)}mm total). Irrigation may be needed.`;
    }
  };

  const getHumidityAlert = () => {
    if (avgHumidity > 85) {
      return `💦 Very high humidity (avg ${Math.round(avgHumidity)}%). Risk of fungal diseases. Monitor crops closely.`;
    } else if (avgHumidity > 70) {
      return `🌾 High humidity (avg ${Math.round(avgHumidity)}%). Good for most crops, watch for pests.`;
    } else if (avgHumidity >= 60) {
      return `✅ Optimal humidity (avg ${Math.round(avgHumidity)}%). Ideal conditions for crop growth.`;
    } else if (avgHumidity >= 40) {
      return `🌤️ Moderate humidity (avg ${Math.round(avgHumidity)}%). Acceptable for most crops.`;
    } else {
      return `⚠️ Low humidity (avg ${Math.round(avgHumidity)}%). Increase irrigation to prevent stress.`;
    }
  };

  const getWindSpeedAlert = () => {
    if (maxWindSpeed > 30) {
      return `🌪️ Strong winds expected (max ${Math.round(maxWindSpeed)} km/h). Secure structures and delay spraying.`;
    } else if (maxWindSpeed > 20) {
      return `💨 Moderate winds predicted (max ${Math.round(maxWindSpeed)} km/h). Avoid crop spraying activities.`;
    } else if (avgWindSpeed > 15) {
      return `🌬️ Breezy conditions (avg ${Math.round(avgWindSpeed)} km/h). Good air circulation for crops.`;
    } else {
      return `🍃 Light winds (avg ${Math.round(avgWindSpeed)} km/h). Ideal for spraying and other field activities.`;
    }
  };

  const tempChartConfig = {
    ...baseChartConfig,
    color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
    propsForDots: {
      r: "5",
      strokeWidth: "2",
      stroke: "#EF4444",
    },
  };

  const precipChartConfig = {
    ...baseChartConfig,
    color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`,
    fillShadowGradientFrom: "#0EA5E9",
    fillShadowGradientFromOpacity: 0.8,
    fillShadowGradientTo: "#0EA5E9",
    fillShadowGradientToOpacity: 0.3,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>📊 Detailed Analytics</Text>
        <Text style={styles.subtitle}>ML Model Predictions</Text>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>🌡️ Temperature Forecast</Text>
          <Text style={styles.chartSubtitle}>7-Day ML Predicted Temperature</Text>
        </View>
        <LineChart
          data={temperatureData}
          width={screenWidth - 32}
          height={240}
          chartConfig={tempChartConfig}
          bezier
          style={styles.chart}
          withInnerLines={true}
          withOuterLines={true}
          withVerticalLines={false}
          withHorizontalLines={true}
          withVerticalLabels={true}
          withHorizontalLabels={true}
          fromZero={false}
          segments={5}
          yAxisSuffix="°C"
          yAxisInterval={1}
          withDots={true}
          withShadow={false}
        />
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{getTempAlert()}</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>💧 Precipitation Forecast</Text>
          <Text style={styles.chartSubtitle}>ML Predicted Rainfall (mm)</Text>
        </View>
        <BarChart
          data={precipitationData}
          width={screenWidth - 32}
          height={240}
          chartConfig={precipChartConfig}
          style={styles.chart}
          showValuesOnTopOfBars={true}
          withInnerLines={true}
          withVerticalLabels={true}
          withHorizontalLabels={true}
          fromZero={true}
          segments={5}
          yAxisLabel=""
          yAxisSuffix="mm"
          yAxisInterval={1}
          flatColor={false}
        />
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{getPrecipAlert()}</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>💨 Humidity Trend</Text>
          <Text style={styles.chartSubtitle}>ML Predicted Relative Humidity</Text>
        </View>
        <LineChart
          data={humidityData}
          width={screenWidth - 32}
          height={240}
          chartConfig={{
            ...baseChartConfig,
            color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
            propsForDots: {
              r: "5",
              strokeWidth: "2",
              stroke: "#10B981",
            },
          }}
          bezier
          style={styles.chart}
          withInnerLines={true}
          withOuterLines={true}
          withVerticalLines={false}
          withHorizontalLines={true}
          fromZero={false}
          segments={5}
          yAxisSuffix="%"
          yAxisInterval={1}
          withDots={true}
          withShadow={false}
        />
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{getHumidityAlert()}</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>🌬️ Wind Speed Forecast</Text>
          <Text style={styles.chartSubtitle}>ML Predicted Wind Speed</Text>
        </View>
        <LineChart
          data={windSpeedData}
          width={screenWidth - 32}
          height={240}
          chartConfig={{
            ...baseChartConfig,
            color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
            propsForDots: {
              r: "5",
              strokeWidth: "2",
              stroke: "#8B5CF6",
            },
          }}
          bezier
          style={styles.chart}
          withInnerLines={true}
          withOuterLines={true}
          withVerticalLines={false}
          withHorizontalLines={true}
          fromZero={true}
          segments={5}
          yAxisSuffix=" km/h"
          yAxisInterval={1}
          withDots={true}
          withShadow={false}
        />
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{getWindSpeedAlert()}</Text>
        </View>
      </View>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>📈 Week Summary</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Avg Temp</Text>
            <Text style={styles.summaryValue}>{Math.round(avgTemp)}°C</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Max Temp</Text>
            <Text style={styles.summaryValue}>{Math.round(maxTemp)}°C</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Rain</Text>
            <Text style={styles.summaryValue}>{Math.round(totalPrecip)}mm</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Avg Humidity</Text>
            <Text style={styles.summaryValue}>{Math.round(avgHumidity)}%</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: "#9CA3AF",
    textAlign: "center",
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  chartContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  chartHeader: {
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  chartSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "400",
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  legendContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 16,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
  },
  infoBox: {
    backgroundColor: "#F0F9FF",
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#0EA5E9",
  },
  infoText: {
    fontSize: 13,
    color: "#0369A1",
    fontWeight: "500",
  },
  summaryContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0369A1",
  },
});
