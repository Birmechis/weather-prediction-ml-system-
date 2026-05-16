import { AlertSeverity, WeatherAlert } from "@/types/alert";

export const getSeverityColor = (severity: AlertSeverity): string => {
  switch (severity) {
    case "warning":
      return "#EF4444";
    case "watch":
      return "#F59E0B";
    case "advisory":
      return "#3B82F6";
    default:
      return "#6B7280";
  }
};

export const getSeverityBackgroundColor = (severity: AlertSeverity): string => {
  switch (severity) {
    case "warning":
      return "#FEF2F2";
    case "watch":
      return "#FFFBEB";
    case "advisory":
      return "#EFF6FF";
    default:
      return "#F3F4F6";
  }
};

export const alertTypes = ["All Types", "Flood", "Storm", "Heat", "Drought"] as const;
export const severityTypes = ["All Severity", "warning", "watch", "advisory"] as const;

export type AlertType = typeof alertTypes[number];
export type SeverityType = typeof severityTypes[number];

export const filterAlerts = (
  alerts: WeatherAlert[],
  filterType: AlertType,
  filterSeverity: SeverityType
): WeatherAlert[] => {
  return alerts.filter((alert) => {
    const matchesType =
      filterType === "All Types" ||
      (filterType === "Flood" &&
        (alert.title.toLowerCase().includes("flood") ||
          alert.title.toLowerCase().includes("rain"))) ||
      (filterType === "Storm" &&
        (alert.title.toLowerCase().includes("storm") ||
          alert.title.toLowerCase().includes("thunder") ||
          alert.title.toLowerCase().includes("wind"))) ||
      (filterType === "Heat" && alert.title.toLowerCase().includes("heat")) ||
      (filterType === "Drought" &&
        (alert.title.toLowerCase().includes("drought") ||
          alert.title.toLowerCase().includes("dry")));

    const matchesSeverity =
      filterSeverity === "All Severity" || alert.severity === filterSeverity;

    return matchesType && matchesSeverity;
  });
};
