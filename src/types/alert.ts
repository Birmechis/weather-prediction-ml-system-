export type AlertSeverity = "warning" | "watch" | "advisory";

export interface WeatherAlert {
  id: string;
  title: string;
  description: string;
  location: string;
  validUntil: string;
  severity: AlertSeverity;
  type?: string;
  createdAt?: string;
  expiresAt?: string;
  isActive?: boolean;
}

export type AlertTab = "Active Alerts" | "History" | "Settings";

export interface AlertThresholds {
  highTemp: string;
  lowTemp: string;
  heavyRainfall: string;
  highWind: string;
}

export interface StoredAlert extends WeatherAlert {
  createdAt: string;
  expiresAt: string;
  isActive: boolean;
}
