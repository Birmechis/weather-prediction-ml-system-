import { useState, useEffect, useCallback, useMemo } from "react";
import { fetchWeatherForLocation, getRainfallPrediction, ETHIOPIAN_LOCATIONS, type WeatherData } from "@/api/client";
import { WeatherAlert, AlertThresholds, StoredAlert } from "@/types/alert";
import { useAuth } from "@/contexts/AuthContext";
import {
  loadAlertHistory,
  addAlertsToHistory,
  updateAlertStatus,
  getActiveAlerts,
  getHistoricalAlerts,
  calculateExpirationTime,
} from "@/utils/alertStorage";

export function useWeatherAlerts(thresholds: AlertThresholds) {
  const { token } = useAuth();
  const [weatherData, setWeatherData] = useState<Map<number, WeatherData>>(new Map());
  const [precipitationData, setPrecipitationData] = useState<Map<number, number>>(new Map());
  const [loading, setLoading] = useState(true);
  const [alertHistory, setAlertHistory] = useState<StoredAlert[]>([]);
  const [activeStoredAlerts, setActiveStoredAlerts] = useState<StoredAlert[]>([]);

  useEffect(() => {
    const loadHistory = async () => {
      const history = await loadAlertHistory();
      setAlertHistory(history);

      await updateAlertStatus();

      const active = await getActiveAlerts();
      const historical = await getHistoricalAlerts();

      setActiveStoredAlerts(active);
      setAlertHistory(historical);
    };

    loadHistory();
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      await updateAlertStatus();
      const active = await getActiveAlerts();
      const historical = await getHistoricalAlerts();

      setActiveStoredAlerts(active);
      setAlertHistory(historical);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const fetchAllWeatherData = useCallback(async () => {
    setLoading(true);
    const weatherMap = new Map<number, WeatherData>();
    const precipMap = new Map<number, number>();

    for (const location of ETHIOPIAN_LOCATIONS) {
      try {
        const data = await fetchWeatherForLocation(location.id);
        weatherMap.set(location.id, data);

        if (token) {
          try {
            const prediction = await getRainfallPrediction(location.name, token);
            const tomorrowPrecip = prediction.tomorrow?.precipitation || 0;
            precipMap.set(location.id, tomorrowPrecip);
          } catch (predError) {
            console.warn(`Failed to fetch prediction for ${location.name}:`, predError);
            precipMap.set(location.id, 0);
          }
        }
      } catch (error) {
        console.error(`Failed to fetch weather for ${location.name}:`, error);
      }
    }

    setWeatherData(weatherMap);
    setPrecipitationData(precipMap);
    setLoading(false);
  }, [token]);

  useEffect(() => {
    fetchAllWeatherData();
  }, [fetchAllWeatherData]);

  const generateRealAlerts = useCallback((): WeatherAlert[] => {
    const alerts: WeatherAlert[] = [];
    const highTemp = parseFloat(thresholds.highTemp) || 35;
    const lowTemp = parseFloat(thresholds.lowTemp) || 10;
    const heavyRain = parseFloat(thresholds.heavyRainfall) || 40;
    const highWind = parseFloat(thresholds.highWind) || 60;

    ETHIOPIAN_LOCATIONS.forEach((location) => {
      const weather = weatherData.get(location.id);
      if (!weather) return;

      const precipitation = precipitationData.get(location.id) || 0;

      if (weather.temperature >= highTemp) {
        const alert: WeatherAlert = {
          id: `heat-${location.id}`,
          title: "Heat Warning",
          description: `Temperature reaching ${weather.temperature}°C. Stay hydrated and avoid prolonged outdoor activities.`,
          location: location.name,
          validUntil: "Until temperatures drop below threshold",
          severity: weather.temperature >= highTemp + 5 ? "warning" : "watch",
          type: "heat",
        };
        alerts.push(alert);
      }

      if (weather.temperature <= lowTemp) {
        const alert: WeatherAlert = {
          id: `cold-${location.id}`,
          title: "Cold Warning",
          description: `Low temperature of ${weather.temperature}°C. Protect sensitive crops and livestock.`,
          location: location.name,
          validUntil: "Until temperatures rise above threshold",
          severity: "watch",
          type: "cold",
        };
        alerts.push(alert);
      }

      if (precipitation >= heavyRain) {
        const alert: WeatherAlert = {
          id: `rain-${location.id}`,
          title: "Heavy Rainfall Warning",
          description: `Heavy rainfall of ${precipitation.toFixed(1)}mm predicted. Risk of flooding and waterlogging.`,
          location: location.name,
          validUntil: "Next 24 hours",
          severity: precipitation >= heavyRain + 20 ? "warning" : "watch",
          type: "rainfall",
        };
        alerts.push(alert);
      }

      if (weather.windSpeed >= highWind) {
        const alert: WeatherAlert = {
          id: `wind-${location.id}`,
          title: "Strong Wind Warning",
          description: `Wind speeds reaching ${weather.windSpeed} km/h. Secure loose items and avoid tall structures.`,
          location: location.name,
          validUntil: "Until winds subside",
          severity: weather.windSpeed >= highWind + 20 ? "warning" : "watch",
          type: "wind",
        };
        alerts.push(alert);
      }

      if (weather.condition === "THUNDERSTORM" || weather.condition === "THUNDERSTORM WITH HAIL") {
        const alert: WeatherAlert = {
          id: `storm-${location.id}`,
          title: "Thunderstorm Warning",
          description: "Severe thunderstorms with lightning detected. Seek shelter immediately.",
          location: location.name,
          validUntil: "Until storm passes",
          severity: "warning",
          type: "storm",
        };
        alerts.push(alert);
      }

      if (weather.condition === "FOGGY") {
        const alert: WeatherAlert = {
          id: `fog-${location.id}`,
          title: "Fog Advisory",
          description: "Reduced visibility due to fog. Exercise caution when traveling.",
          location: location.name,
          validUntil: "Until visibility improves",
          severity: "advisory",
          type: "wind",
        };
        alerts.push(alert);
      }
    });

    return alerts;
  }, [weatherData, precipitationData, thresholds]);

  const realAlerts = useMemo(() => generateRealAlerts(), [generateRealAlerts]);

  useEffect(() => {
    const saveNewAlerts = async () => {
      if (realAlerts.length > 0) {
        await addAlertsToHistory(realAlerts);

        const active = await getActiveAlerts();
        const historical = await getHistoricalAlerts();

        setActiveStoredAlerts(active);
        setAlertHistory(historical);
      }
    };

    saveNewAlerts();
  }, [realAlerts]);

  return {
    weatherData,
    loading,
    alertHistory,
    realAlerts: activeStoredAlerts,
    refresh: fetchAllWeatherData,
  };
}
