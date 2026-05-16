import { API_BASE_URL } from "../constants/config";

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  token?: string | null;
  body?: unknown;
};

export type TokenResponse = {
  access_token: string;
  token_type: string;
  user: {
    user_id: string;
    email: string;
    role: string;
  };
};

export type UserResponse = {
  user_id: string;
  full_name: string;
  role: string;
  location: string;
  created_at: string;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", token, body } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function login(email: string, password: string): Promise<TokenResponse> {
  const response = await apiRequest<{ success: boolean; data: TokenResponse; message: string }>("/api/auth/login", {
    method: "POST",
    body: { email: email.trim().toLowerCase(), password: password.trim() },
  });
  return response.data;
}

export async function register(
  full_name: string,
  email: string,
  password: string,
  role: string = "resident",
  location: string = "Haramaya"
): Promise<UserResponse> {
  const response = await apiRequest<{ success: boolean; data: UserResponse; message: string }>("/api/auth/create-profile", {
    method: "POST",
    body: { full_name, email: email.trim().toLowerCase(), role, location },
  });
  return response.data;
}

export async function getCurrentUser(token: string): Promise<UserResponse> {
  const response = await apiRequest<{ success: boolean; data: UserResponse; message: string }>("/api/auth/profile", {
    method: "GET",
    token,
  });
  return response.data;
}

export async function updateUserProfile(
  token: string,
  updates: { full_name?: string; role?: string; location?: string }
): Promise<UserResponse> {
  const response = await apiRequest<{ success: boolean; data: UserResponse; message: string }>("/api/auth/profile", {
    method: "PUT",
    token,
    body: updates,
  });
  return response.data;
}

export type Location = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
};

export const ETHIOPIAN_LOCATIONS: Location[] = [
  { id: 1, name: "Haramaya", latitude: 9.2667, longitude: 42.0333 },
  { id: 2, name: "Deder", latitude: 9.2500, longitude: 41.8833 },
  { id: 3, name: "Bedeno", latitude: 9.1167, longitude: 41.9667 },
  { id: 4, name: "Babile", latitude: 9.1333, longitude: 42.2000 },
  { id: 5, name: "Chinaksen", latitude: 9.3833, longitude: 41.8500 },
  { id: 6, name: "Goro Gutu", latitude: 9.1500, longitude: 41.7500 },
  { id: 7, name: "Kersa", latitude: 9.4167, longitude: 42.1167 },
  { id: 8, name: "Kurfachu", latitude: 9.2500, longitude: 41.9167 },
  { id: 9, name: "Mullu", latitude: 9.3333, longitude: 42.0833 },
  { id: 10, name: "Meta", latitude: 9.0833, longitude: 42.2500 },
];

export type WeatherData = {
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  condition: string;
  icon: string;
  location?: string;
  pressure?: number;
  cloudCover?: number;
  timestamp?: string;
  cached?: boolean;
};

export type PredictionResult = {
  location: string;
  rainfall_prediction: number;
  confidence_score: number;
  tomorrow: {
    temperature: number;
    humidity: number;
    wind_speed: number;
    precipitation: number;
  };
  input_features: Record<string, number>;
  prediction_id: string;
  created_at: string;
  weather: WeatherData;
};

export type PredictionHistory = {
  id: string;
  user_id: string;
  location: string;
  rainfall_prediction: number;
  confidence_score: number;
  tomorrow_temperature: number;
  tomorrow_humidity: number;
  tomorrow_wind_speed: number;
  tomorrow_precipitation: number;
  created_at: string;
};

function determineCondition(cloudCover: number, windSpeed: number, temperature: number): string {
  if (cloudCover < 20) {
    return temperature > 30 ? "HOT AND SUNNY" : "CLEAR";
  } else if (cloudCover < 50) {
    return "PARTLY CLOUDY";
  } else if (cloudCover < 80) {
    return "CLOUDY";
  } else {
    if (windSpeed > 20) {
      return "STORMY";
    }
    return "OVERCAST";
  }
}

function getWeatherIcon(condition: string): string {
  const lower = condition.toLowerCase();
  if (lower.includes('clear') || lower.includes('sunny')) return '☀️';
  if (lower.includes('partly')) return '⛅';
  if (lower.includes('cloud') || lower.includes('overcast')) return '☁️';
  if (lower.includes('heavy rain') || lower.includes('thunderstorm')) return '⛈️';
  if (lower.includes('light rain') || lower.includes('drizzle')) return '🌦️';
  if (lower.includes('rain')) return '🌧️';
  if (lower.includes('fog')) return '🌫️';
  if (lower.includes('storm') || lower.includes('thunder')) return '⛈️';
  if (lower.includes('snow')) return '🌨️';
  if (lower.includes('hot')) return '🌡️';
  if (lower.includes('cool')) return '🌤️';
  return '🌤️';
}

export async function fetchWeatherForLocation(woredaNameOrId: string | number): Promise<WeatherData> {
  let woredaName: string;
  if (typeof woredaNameOrId === 'number') {
    const location = ETHIOPIAN_LOCATIONS.find(loc => loc.id === woredaNameOrId);
    if (!location) throw new Error(`Location with ID ${woredaNameOrId} not found`);
    woredaName = location.name;
  } else {
    woredaName = woredaNameOrId;
  }

  const response = await apiRequest<{
    success: boolean;
    data: {
      location: string;
      temperature: number;
      humidity: number;
      pressure: number;
      wind_speed: number;
      cloud_cover: number;
      timestamp: string;
      cached?: boolean;
    };
    message: string;
  }>(`/api/weather/current?woreda=${encodeURIComponent(woredaName)}`);
  
  const data = response.data;
  const condition = determineCondition(data.cloud_cover, data.wind_speed, data.temperature);
  
  return {
    temperature: data.temperature,
    humidity: data.humidity,
    windSpeed: data.wind_speed,
    precipitation: 0,
    condition: condition,
    icon: getWeatherIcon(condition),
    location: data.location,
    pressure: data.pressure,
    cloudCover: data.cloud_cover,
    timestamp: data.timestamp,
    cached: data.cached,
  };
}

export async function getRainfallPrediction(woreda: string, token: string): Promise<PredictionResult> {
  const response = await apiRequest<{
    success: boolean;
    data: PredictionResult;
    message: string;
  }>(`/api/weather/predict?woreda=${encodeURIComponent(woreda)}`, {
    method: "GET",
    token,
  });
  
  return response.data;
}

export async function getPredictionHistory(token: string, page: number = 1, limit: number = 20): Promise<{
  predictions: PredictionHistory[];
  pagination: { page: number; limit: number; total: number };
}> {
  const response = await apiRequest<{
    success: boolean;
    data: {
      predictions: PredictionHistory[];
      pagination: { page: number; limit: number; total: number };
    };
    message: string;
  }>(`/api/predictions/history?page=${page}&limit=${limit}`, {
    method: "GET",
    token,
  });
  
  return response.data;
}

export async function getExtendedForecast(woreda: string, token: string, days: number = 7): Promise<{
  forecasts: Array<{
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
  }>;
  summary: {
    avgHigh: number;
    avgLow: number;
    totalRain: number;
    rainyDays: number;
  };
}> {
  try {
    const response = await apiRequest<{
      success: boolean;
      data: {
        location: string;
        forecasts: Array<{
          day_offset: number;
          temperature: number;
          humidity: number;
          wind_speed: number;
          precipitation: number;
          confidence_score: number;
        }>;
        summary: {
          avg_temperature: number;
          avg_humidity: number;
          total_precipitation: number;
          rainy_days: number;
          avg_confidence: number;
        };
      };
      message: string;
    }>(`/api/weather/forecast?woreda=${encodeURIComponent(woreda)}&days=${days}`, {
      method: "GET",
      token,
    });
    
    const mlForecasts = response.data.forecasts;
    const today = new Date();
    
    const getDayCondition = (temp: number, humidity: number, wind: number, precipitation: number): string => {
      if (precipitation >= 15) return wind > 15 ? "THUNDERSTORM" : "HEAVY RAIN";
      if (precipitation >= 5) return "LIGHT RAIN";
      if (precipitation >= 2) return "DRIZZLE";
      if (humidity > 85 && temp > 25) return "HOT AND HUMID";
      if (humidity < 30 && temp > 30) return "HOT AND SUNNY";
      if (humidity < 40 && temp > 25) return "CLEAR";
      if (humidity > 70 && wind > 15) return "STORMY";
      if (humidity > 65) return "OVERCAST";
      if (humidity > 50) return "CLOUDY";
      if (humidity > 30) return "PARTLY CLOUDY";
      if (temp < 15) return "COOL AND CLEAR";
      return "CLEAR";
    };
    
    const forecasts = mlForecasts.map((mlDay, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() + index);
      
      const temp = mlDay.temperature;
      const humidity = mlDay.humidity;
      const windSpeed = mlDay.wind_speed;
      const precipitation = mlDay.precipitation;
      const condition = getDayCondition(temp, humidity, windSpeed, precipitation);
      
      return {
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        dayName: index === 0 ? "Today" : index === 1 ? "Tomorrow" : date.toLocaleDateString("en-US", { weekday: "short" }),
        temperature: Math.round(temp),
        high: Math.round(temp),
        low: Math.round(temp - 8),
        humidity: Math.round(humidity),
        windSpeed: Math.round(windSpeed),
        condition: condition,
        icon: getWeatherIcon(condition),
        precipitation: Math.round(precipitation),
      };
    });
    
    const avgHigh = Math.round(forecasts.reduce((sum, day) => sum + day.high, 0) / forecasts.length);
    const avgLow = Math.round(forecasts.reduce((sum, day) => sum + day.low, 0) / forecasts.length);
    const totalRain = Math.round(forecasts.reduce((sum, day) => sum + day.precipitation, 0));
    const rainyDays = forecasts.filter(day => day.precipitation > 5).length;
    
    return {
      forecasts,
      summary: { avgHigh, avgLow, totalRain, rainyDays }
    };
    
  } catch (error) {
    console.error('Error generating ML-only extended forecast:', error);
    throw error;
  }
}

export async function getSupportedWoredas(): Promise<string[]> {
  const response = await apiRequest<{
    success: boolean;
    data: string[];
    message: string;
  }>("/api/weather/woredas");
  
  return response.data;
}

export type ModelMetrics = {
  model_type: string;
  n_estimators: number;
  max_depth: number | null;
  min_samples_split: number;
  n_features: number;
  n_outputs: number;
  feature_names: string[];
  output_names: string[];
  oob_score_pct: number | null;
  feature_importances: Record<string, number>;
  per_output_metrics: Record<string, {
    mean_prediction: number;
    std_deviation: number;
    tree_consistency_pct: number;
  }>;
  training_data: string;
  scaler_type: string;
};

export async function getModelMetrics(token: string): Promise<ModelMetrics> {
  const response = await apiRequest<{
    success: boolean;
    data: ModelMetrics;
    message: string;
  }>("/api/weather/model-metrics", {
    method: "GET",
    token,
  });
  return response.data;
}
