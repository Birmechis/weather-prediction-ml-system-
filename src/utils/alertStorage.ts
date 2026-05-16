import AsyncStorage from '@react-native-async-storage/async-storage';
import { WeatherAlert, StoredAlert } from '@/types/alert';

const ALERT_HISTORY_KEY = 'weather_alert_history';
const MAX_HISTORY_ITEMS = 100;

export const calculateExpirationTime = (alert: WeatherAlert): Date => {
  const now = new Date();
  const expirationHours: Record<string, number> = {
    heat: 12,
    cold: 12,
    rainfall: 24,
    wind: 6,
    storm: 3,
    default: 12,
  };

  const hours = expirationHours[alert.type || 'default'] || expirationHours.default;
  const multiplier = alert.severity === 'warning' ? 1 : 1.5;

  return new Date(now.getTime() + hours * multiplier * 60 * 60 * 1000);
};

export const loadAlertHistory = async (): Promise<StoredAlert[]> => {
  try {
    const historyJson = await AsyncStorage.getItem(ALERT_HISTORY_KEY);
    if (!historyJson) return [];

    const history: StoredAlert[] = JSON.parse(historyJson);

    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    return history.filter(alert => {
      const createdDate = new Date(alert.createdAt);
      return createdDate > ninetyDaysAgo;
    });
  } catch (error) {
    console.error('Failed to load alert history:', error);
    return [];
  }
};

export const saveAlertHistory = async (history: StoredAlert[]): Promise<void> => {
  try {
    const trimmedHistory = history.slice(0, MAX_HISTORY_ITEMS);
    await AsyncStorage.setItem(ALERT_HISTORY_KEY, JSON.stringify(trimmedHistory));
  } catch (error) {
    console.error('Failed to save alert history:', error);
  }
};

export const addAlertsToHistory = async (newAlerts: WeatherAlert[]): Promise<StoredAlert[]> => {
  const history = await loadAlertHistory();
  const now = new Date().toISOString();

  const storedAlerts: StoredAlert[] = newAlerts.map(alert => ({
    ...alert,
    createdAt: now,
    expiresAt: calculateExpirationTime(alert).toISOString(),
    isActive: true,
  }));

  const updatedHistory = [...storedAlerts];

  for (const existingAlert of history) {
    if (!storedAlerts.some(a => a.id === existingAlert.id)) {
      updatedHistory.push(existingAlert);
    }
  }

  updatedHistory.sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  await saveAlertHistory(updatedHistory);
  return updatedHistory;
};

export const updateAlertStatus = async (): Promise<StoredAlert[]> => {
  const history = await loadAlertHistory();
  const now = new Date();

  let hasChanges = false;
  const updatedHistory = history.map(alert => {
    const expiresAt = new Date(alert.expiresAt);

    if (alert.isActive && now > expiresAt) {
      hasChanges = true;
      return { ...alert, isActive: false };
    }

    return alert;
  });

  if (hasChanges) {
    await saveAlertHistory(updatedHistory);
  }

  return updatedHistory;
};

export const getActiveAlerts = async (): Promise<StoredAlert[]> => {
  const history = await updateAlertStatus();
  return history.filter(alert => alert.isActive);
};

export const getHistoricalAlerts = async (): Promise<StoredAlert[]> => {
  const history = await updateAlertStatus();
  return history.filter(alert => !alert.isActive);
};

export const clearAlertHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(ALERT_HISTORY_KEY);
  } catch (error) {
    console.error('Failed to clear alert history:', error);
  }
};

export const deactivateAlert = async (alertId: string): Promise<void> => {
  const history = await loadAlertHistory();
  const updatedHistory = history.map(alert =>
    alert.id === alertId ? { ...alert, isActive: false } : alert
  );
  await saveAlertHistory(updatedHistory);
};

export const getAlertStatistics = async () => {
  const history = await loadAlertHistory();
  const activeAlerts = history.filter(a => a.isActive);
  const historicalAlerts = history.filter(a => !a.isActive);

  const typeCount: Record<string, number> = {};
  history.forEach(alert => {
    const type = alert.type || 'other';
    typeCount[type] = (typeCount[type] || 0) + 1;
  });

  const severityCount: Record<string, number> = {};
  history.forEach(alert => {
    severityCount[alert.severity] = (severityCount[alert.severity] || 0) + 1;
  });

  return {
    total: history.length,
    active: activeAlerts.length,
    historical: historicalAlerts.length,
    byType: typeCount,
    bySeverity: severityCount,
  };
};
