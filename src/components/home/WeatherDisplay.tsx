import { StyleSheet, Text, View } from "react-native";
import type { WeatherData } from "@/api/client";

interface WeatherDisplayProps {
  weather: WeatherData | null;
}

export default function WeatherDisplay({ weather }: WeatherDisplayProps) {
  return (
    <View style={styles.weatherContainer}>
      <View style={styles.weatherCircle}>
        <View style={styles.innerCircle}>
          <Text style={styles.temperature}>{weather?.temperature || "--"}°C</Text>
          <Text style={styles.condition}>{weather?.condition || "LOADING..."}</Text>
          {weather?.location && (
            <Text style={styles.locationName}>{weather.location}</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  weatherContainer: {
    alignItems: "center",
    marginBottom: 32,
    position: "relative",
    paddingVertical: 20,
  },
  weatherCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#F0F9FF",
    borderWidth: 3,
    borderColor: "#E0F2FE",
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },
  cloudIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  temperature: {
    fontSize: 48,
    fontWeight: "800",
    color: "#0369A1",
  },
  condition: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6B7280",
    letterSpacing: 1,
  },
  locationName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#9CA3AF",
    marginTop: 4,
  },
});
