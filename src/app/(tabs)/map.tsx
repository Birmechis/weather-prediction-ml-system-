import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { fetchWeatherForLocation, getRainfallPrediction, ETHIOPIAN_LOCATIONS, type WeatherData } from "@/api/client";
import type { DistrictData, MetricType, AlertType } from "@/types/weather";
import { useAuth } from "@/contexts/AuthContext";
import MapHeader from "@/components/map/MapHeader";
import DistrictGrid from "@/components/map/DistrictGrid";
import MapLegend from "@/components/map/MapLegend";
import MetricSelector from "@/components/map/MetricSelector";
import MetricDropdown from "@/components/map/MetricDropdown";
import RegionalSummary from "@/components/map/RegionalSummary";
import DistrictDetail from "@/components/map/DistrictDetail";
import AboutMap from "@/components/map/AboutMap";
import { incrementMapViews } from "@/utils/activityTracker";

const generateWeatherAlert = (
  temperature: number,
  rainfall: number,
  humidity: number,
  condition: string
): AlertType => {
  if (temperature >= 35) return "heat";
  if (rainfall >= 40 || (rainfall >= 20 && humidity > 85)) return "flood";
  if (condition.includes("THUNDERSTORM") || condition.includes("HEAVY RAIN") || condition.includes("SHOWERS")) {
    return "storm";
  }
  return null;
};

export default function Map() {
  const { token } = useAuth();
  const [districts, setDistricts] = useState<DistrictData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState<MetricType>("temperature");
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictData | null>(null);
  const [showMetricModal, setShowMetricModal] = useState(false);

  useEffect(() => {
    loadDistrictData();
  }, []);

  const loadDistrictData = async () => {
    setLoading(true);
    try {
      const weatherPromises = ETHIOPIAN_LOCATIONS.map(location =>
        fetchWeatherForLocation(location.name)
      );

      const weatherDataArray = await Promise.all(weatherPromises);

      const rainfallPromises = token
        ? ETHIOPIAN_LOCATIONS.map(location =>
            getRainfallPrediction(location.name, token).catch(() => ({ tomorrow: { precipitation: 0 } }))
          )
        : ETHIOPIAN_LOCATIONS.map(() => Promise.resolve({ tomorrow: { precipitation: 0 } }));

      const rainfallDataArray = await Promise.all(rainfallPromises);

      const districtData: DistrictData[] = ETHIOPIAN_LOCATIONS.map((location, index) => {
        const weather = weatherDataArray[index];
        const temperature = weather.temperature;
        const rainfall = rainfallDataArray[index]?.tomorrow?.precipitation || 0;
        const humidity = weather.humidity;
        const condition = weather.condition;
        const icon = weather.icon;

        return {
          id: location.id,
          name: location.name,
          temperature,
          rainfall,
          humidity,
          condition,
          icon,
          alert: generateWeatherAlert(temperature, rainfall, humidity, condition),
        };
      });

      setDistricts(districtData);

      incrementMapViews();
    } catch (error) {
      console.error("Failed to load district data:", error);
      const mockData: DistrictData[] = ETHIOPIAN_LOCATIONS.map((location) => {
        const temperature = 25 + Math.floor(Math.random() * 10);
        const rainfall = Math.floor(Math.random() * 50);
        const humidity = 50 + Math.floor(Math.random() * 30);

        return {
          id: location.id,
          name: location.name,
          temperature,
          rainfall,
          humidity,
          condition: "Partly Cloudy",
          icon: "☁️",
          alert: generateWeatherAlert(temperature, rainfall, humidity, "Partly Cloudy"),
        };
      });
      setDistricts(mockData);
    } finally {
      setLoading(false);
    }
  };

  const getTemperatureColor = (temp: number): string => {
    if (temp < 24) return "#3B82F6";
    if (temp >= 24 && temp < 28) return "#F59E0B";
    if (temp >= 28 && temp < 32) return "#EF4444";
    return "#991B1B";
  };

  const getRainfallColor = (rainfall: number): string => {
    if (rainfall < 10) return "#3B82F6";
    if (rainfall >= 10 && rainfall < 30) return "#F59E0B";
    if (rainfall >= 30 && rainfall < 50) return "#EF4444";
    return "#991B1B";
  };

  const getMetricValue = (district: DistrictData): number => {
    switch (selectedMetric) {
      case "temperature":
        return district.temperature;
      case "rainfall":
        return district.rainfall;
      case "humidity":
        return district.humidity;
      case "wind":
        return 5 + Math.floor(Math.random() * 15);
      case "alerts":
        return district.alert ? 1 : 0;
      default:
        return district.temperature;
    }
  };

  const getMetricColor = (district: DistrictData): string => {
    const value = getMetricValue(district);
    if (selectedMetric === "temperature") {
      return getTemperatureColor(value);
    } else if (selectedMetric === "rainfall") {
      return getRainfallColor(value);
    } else if (selectedMetric === "alerts") {
      if (district.alert === "flood") return "#3B82F6";
      if (district.alert === "storm") return "#8B5CF6";
      if (district.alert === "heat") return "#EF4444";
      return "#E5E7EB";
    }
    return "#3B82F6";
  };

  const getMetricUnit = (): string => {
    switch (selectedMetric) {
      case "temperature":
        return "°C";
      case "rainfall":
        return "mm";
      case "humidity":
        return "%";
      case "wind":
        return "km/h";
      case "alerts":
        return "";
      default:
        return "";
    }
  };

  const calculateRegionalSummary = () => {
    const avgTemp = Math.round(districts.reduce((sum, d) => sum + d.temperature, 0) / districts.length);
    const totalRainfall = districts.reduce((sum, d) => sum + d.rainfall, 0);
    const avgHumidity = Math.round(districts.reduce((sum, d) => sum + d.humidity, 0) / districts.length);
    const activeAlerts = districts.filter(d => d.alert !== null).length;
    return {
      avgTemp,
      totalRainfall,
      avgHumidity,
      activeAlerts,
      districtsMonitored: districts.length,
    };
  };

  const summary = calculateRegionalSummary();

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#0369A1" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <MapHeader onRefresh={loadDistrictData} />

          <MetricDropdown
            selectedMetric={selectedMetric}
            onPress={() => setShowMetricModal(true)}
          />

          <DistrictGrid
            districts={districts}
            selectedDistrict={selectedDistrict}
            selectedMetric={selectedMetric}
            getMetricValue={getMetricValue}
            getMetricColor={getMetricColor}
            getMetricUnit={getMetricUnit}
            onDistrictPress={setSelectedDistrict}
          />

          <MapLegend selectedMetric={selectedMetric} />

          <DistrictDetail district={selectedDistrict} />

          <RegionalSummary
            avgTemp={summary.avgTemp}
            totalRainfall={summary.totalRainfall}
            avgHumidity={summary.avgHumidity}
            activeAlerts={summary.activeAlerts}
            districtsMonitored={summary.districtsMonitored}
          />

          <AboutMap />
        </View>
      </ScrollView>

      <MetricSelector
        selectedMetric={selectedMetric}
        visible={showMetricModal}
        onClose={() => setShowMetricModal(false)}
        onSelect={setSelectedMetric}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
});
