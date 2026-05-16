export type AlertType = "flood" | "storm" | "heat" | null;

export type DistrictData = {
  id: number;
  name: string;
  temperature: number;
  rainfall: number;
  humidity: number;
  condition: string;
  icon: string;
  alert: AlertType;
};

export type MetricType = "temperature" | "rainfall" | "humidity" | "wind" | "alerts";
