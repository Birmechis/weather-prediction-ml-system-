import { useEffect, useState, useCallback, useMemo } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";
import { useAppContext } from "../../contexts/AppContext";
import { getExtendedForecast } from "../../api/client";
import ForecastHeader from "../../components/forecast/ForecastHeader";
import TabNavigation from "../../components/forecast/TabNavigation";
import ExtendedForecast from "../../components/forecast/ExtendedForecast";
import ForecastSummary from "../../components/forecast/ForecastSummary";
import AgriculturalAdvisory from "../../components/forecast/AgriculturalAdvisory";
import DetailedCharts from "../../components/forecast/DetailedCharts";
import ModelPerformance from "../../components/forecast/ModelPerformance";
import { incrementForecastsViewed } from "../../utils/activityTracker";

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

type SummaryData = {
  avgHigh: number;
  avgLow: number;
  totalRain: number;
  rainyDays: number;
};

type TabType = "daily" | "charts" | "performance";

export default function Forecast() {
  const { token } = useAuth();
  const { selectedLocation } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("daily");
  const [forecastDays, setForecastDays] = useState<ForecastDay[]>([]);
  const [summary, setSummary] = useState<SummaryData>({ avgHigh: 0, avgLow: 0, totalRain: 0, rainyDays: 0 });
  const [selectedDuration, setSelectedDuration] = useState("7 Day");

  const generateMockForecastData = useCallback((days: number): ForecastDay[] => {
    const conditions = [
      "CLEAR", "PARTLY CLOUDY", "CLOUDY", "OVERCAST",
      "LIGHT RAIN", "HEAVY RAIN", "THUNDERSTORM",
      "HOT AND SUNNY", "COOL AND CLEAR", "DRIZZLE"
    ];
    const icons = ["☀️", "⛅", "☁️", "☁️", "🌧️", "⛈️", "⛈️", "🌡️", "🌤️", "🌦️"];
    const today = new Date();

    return Array.from({ length: days }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() + index);

      const conditionIndex = Math.floor(Math.random() * conditions.length);
      const baseTemp = 22 + Math.random() * 12;
      const precipitation = Math.random() < 0.3 ? Math.floor(Math.random() * 25) : 0;

      return {
        id: index + 1,
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        dayName: index === 0 ? "Today" : date.toLocaleDateString("en-US", { weekday: "short" }),
        temperature: Math.round(baseTemp),
        high: Math.round(baseTemp),
        low: Math.round(baseTemp - 8 - Math.random() * 4),
        humidity: 35 + Math.floor(Math.random() * 45),
        windSpeed: 2 + Math.floor(Math.random() * 18),
        condition: conditions[conditionIndex],
        icon: icons[conditionIndex],
        precipitation: precipitation,
      };
    });
  }, []);

  const calculateMockSummary = useCallback((days: ForecastDay[]): SummaryData => {
    const avgHigh = Math.round(days.reduce((sum, day) => sum + day.high, 0) / days.length);
    const avgLow = Math.round(days.reduce((sum, day) => sum + day.low, 0) / days.length);
    const totalRain = days.reduce((sum, day) => sum + day.precipitation, 0);
    const rainyDays = days.filter(day => day.precipitation > 5).length;

    return { avgHigh, avgLow, totalRain, rainyDays };
  }, []);

  const loadForecastData = useCallback(async () => {
    if (!selectedLocation || !token) return;

    setLoading(true);

    try {
      console.log(`Loading ML-based forecast for ${selectedLocation.name}...`);

      const forecastData = await getExtendedForecast(selectedLocation.name, token, 7);

      const transformedForecast: ForecastDay[] = forecastData.forecasts.map((day, index) => ({
        id: index + 1,
        date: day.date,
        dayName: day.dayName,
        temperature: day.temperature,
        high: day.high,
        low: day.low,
        humidity: day.humidity,
        windSpeed: day.windSpeed,
        condition: day.condition,
        icon: day.icon,
        precipitation: day.precipitation,
      }));

      setForecastDays(transformedForecast);
      setSummary(forecastData.summary);

      incrementForecastsViewed();

      console.log('ML forecast loaded successfully:', {
        location: selectedLocation.name,
        days: transformedForecast.length,
        source: 'ML Model Only'
      });

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      console.error("Failed to load ML forecast data:", errorMessage);

      if (!errorMessage.includes('timeout') && !errorMessage.includes('network')) {
        Alert.alert(
          "Forecast Error",
          "Failed to load ML weather forecast. Using fallback data.",
          [{ text: "OK" }]
        );
      }

      const mockData = generateMockForecastData(7);
      setForecastDays(mockData);
      setSummary(calculateMockSummary(mockData));
    } finally {
      setLoading(false);
    }
  }, [selectedLocation, token, generateMockForecastData, calculateMockSummary]);

  useEffect(() => {
    if (selectedLocation && token) {
      const timeoutId = setTimeout(() => {
        loadForecastData();
      }, 0);

      return () => clearTimeout(timeoutId);
    }
  }, [selectedLocation, token, loadForecastData]);

  const tabContent = useMemo(() => {
    switch (activeTab) {
      case "daily":
        return (
          <>
            <ExtendedForecast forecastDays={forecastDays} />
            <View style={styles.summaryRow}>
              <ForecastSummary summary={summary} />
            </View>
            <View style={styles.advisoryContainer}>
              <AgriculturalAdvisory forecastDays={forecastDays} />
            </View>
          </>
        );
      case "charts":
        return <DetailedCharts forecastDays={forecastDays} />;
      case "performance":
        return <ModelPerformance />;
      default:
        return null;
    }
  }, [activeTab, forecastDays, summary]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#0369A1" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
      >
        <View style={styles.content}>
          <ForecastHeader
            selectedDuration={selectedDuration}
            onDurationChange={setSelectedDuration}
            locationName={selectedLocation?.name}
          />

          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

          {tabContent}
        </View>
      </ScrollView>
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
  summaryRow: {
    marginTop: 16,
  },
  advisoryContainer: {
    marginTop: 16,
  },
  placeholderContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
});
