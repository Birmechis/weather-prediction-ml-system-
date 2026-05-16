import AsyncStorage from '@react-native-async-storage/async-storage';

export type ActivityStats = {
  forecastsViewed: number;
  alertsReceived: number;
  mapViews: number;
  tipsRead: number;
};

const ACTIVITY_STATS_KEY = 'activity_stats';

export async function getActivityStats(): Promise<ActivityStats> {
  try {
    const stats = await AsyncStorage.getItem(ACTIVITY_STATS_KEY);
    if (stats) {
      return JSON.parse(stats);
    }
  } catch (error) {
    console.error('Failed to load activity stats:', error);
  }
  
  return {
    forecastsViewed: 0,
    alertsReceived: 0,
    mapViews: 0,
    tipsRead: 0,
  };
}

export async function incrementForecastsViewed(): Promise<void> {
  try {
    const stats = await getActivityStats();
    stats.forecastsViewed += 1;
    await AsyncStorage.setItem(ACTIVITY_STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Failed to increment forecasts viewed:', error);
  }
}

export async function incrementAlertsReceived(): Promise<void> {
  try {
    const stats = await getActivityStats();
    stats.alertsReceived += 1;
    await AsyncStorage.setItem(ACTIVITY_STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Failed to increment alerts received:', error);
  }
}

export async function incrementMapViews(): Promise<void> {
  try {
    const stats = await getActivityStats();
    stats.mapViews += 1;
    await AsyncStorage.setItem(ACTIVITY_STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Failed to increment map views:', error);
  }
}

export async function incrementTipsRead(): Promise<void> {
  try {
    const stats = await getActivityStats();
    stats.tipsRead += 1;
    await AsyncStorage.setItem(ACTIVITY_STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Failed to increment tips read:', error);
  }
}

export async function resetActivityStats(): Promise<void> {
  try {
    const emptyStats: ActivityStats = {
      forecastsViewed: 0,
      alertsReceived: 0,
      mapViews: 0,
      tipsRead: 0,
    };
    await AsyncStorage.setItem(ACTIVITY_STATS_KEY, JSON.stringify(emptyStats));
  } catch (error) {
    console.error('Failed to reset activity stats:', error);
  }
}
