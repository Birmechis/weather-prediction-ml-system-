import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/contexts/AuthContext";
import { useAppContext } from "@/contexts/AppContext";
import {
  fetchWeatherForLocation,
  type WeatherData
} from "@/api/client";
import LocationSelector from "@/components/home/LocationSelector";
import WeatherDisplay from "@/components/home/WeatherDisplay";
import WeatherConditionsCards from "@/components/home/WeatherConditionsCards";

export default function Home() {
  const { user } = useAuth();
  const { selectedLocation, setSelectedLocation } = useAppContext();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedLocation) {
      loadWeather();
    }
  }, [selectedLocation]);

  const loadWeather = async () => {
    if (!selectedLocation) return;
    setLoading(true);
    try {
      const weatherData = await fetchWeatherForLocation(selectedLocation.name);
      setWeather(weatherData);
    } catch (error) {
      Alert.alert("Error", "Failed to load weather data");
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (woreda: string) => {
    const { PRESET_LOCATIONS } = require("@/constants/config");
    const location = PRESET_LOCATIONS.find((loc: any) => loc.name === woreda);
    if (location) {
      setSelectedLocation(location);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#0369A1" />
        <Text style={styles.loadingText}>Loading weather data...</Text>
      </SafeAreaView>
    );
  }

  const isResident = user?.role === "resident";
  const isFarmer = user?.role === "farmer";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LocationSelector
          selectedLocation={selectedLocation?.name ?? ""}
          onLocationSelect={handleLocationSelect}
        />

        <WeatherDisplay weather={weather} userRole={user?.role} />

        <Text style={styles.sectionTitle}>
          {isResident ? "General Weather Conditions" : "Daily Conditions"}
        </Text>
        <WeatherConditionsCards weather={weather} userRole={user?.role} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: "#6B7280",
  },
});
