import { View, StyleSheet, Dimensions } from "react-native";
import DistrictCard from "./DistrictCard";
import type { DistrictData } from "@/types/weather";

const screenWidth = Dimensions.get("window").width;
const GRID_PADDING = 16;
const GAP = 12;
const ITEM_WIDTH = (screenWidth - GRID_PADDING * 2 - GAP * 3) / 4;


interface DistrictGridProps {
  districts: DistrictData[];
  selectedDistrict: DistrictData | null;
  selectedMetric: "temperature" | "rainfall" | "humidity" | "wind" | "alerts";
  getMetricValue: (district: DistrictData) => number;
  getMetricColor: (district: DistrictData) => string;
  getMetricUnit: () => string;
  onDistrictPress: (district: DistrictData) => void;
}

export default function DistrictGrid({
  districts,
  selectedDistrict,
  selectedMetric,
  getMetricValue,
  getMetricColor,
  getMetricUnit,
  onDistrictPress,
}: DistrictGridProps) {
  return (
    <View style={styles.grid}>
      {districts.map((district) => (
        <View key={district.id} style={styles.item}>
          <DistrictCard
            name={district.name}
            value={getMetricValue(district)}
            unit={getMetricUnit()}
            color={getMetricColor(district)}
            isSelected={selectedDistrict?.id === district.id}
            alert={district.alert}
            showAlertIcon={selectedMetric === "alerts"}
            onPress={() => onDistrictPress(district)}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: GRID_PADDING,
    gap: GAP,
  },
  item: {
    width: ITEM_WIDTH,
    aspectRatio: 1,
    marginBottom: GAP,
  },
});
