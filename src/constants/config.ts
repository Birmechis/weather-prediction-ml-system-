export type LocationChoice = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
};

export const API_BASE_URL = "http://localhost:8000";

export const PRESET_LOCATIONS: LocationChoice[] = [
  { id: "1", name: "Haramaya", latitude: 9.2667, longitude: 42.0333 },
  { id: "2", name: "Deder", latitude: 9.2500, longitude: 41.8833 },
  { id: "3", name: "Bedeno", latitude: 9.1167, longitude: 41.9667 },
  { id: "4", name: "Babile", latitude: 9.1333, longitude: 42.2000 },
  { id: "5", name: "Chinaksen", latitude: 9.3833, longitude: 41.8500 },
  { id: "6", name: "Goro Gutu", latitude: 9.1500, longitude: 41.7500 },
  { id: "7", name: "Kersa", latitude: 9.4167, longitude: 42.1167 },
  { id: "8", name: "Kurfachu", latitude: 9.2500, longitude: 41.9167 },
  { id: "9", name: "Mullu", latitude: 9.3333, longitude: 42.0833 },
  { id: "10", name: "Meta", latitude: 9.0833, longitude: 42.2500 },
];

