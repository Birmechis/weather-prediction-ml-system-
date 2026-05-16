import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ETHIOPIAN_LOCATIONS, type Location } from "@/api/client";

interface AlertLocationSelectorProps {
  selectedLocation: number;
  onLocationSelect: (locationId: number) => void;
}

export default function AlertLocationSelector({ selectedLocation, onLocationSelect }: AlertLocationSelectorProps) {
  return (
    <View style={styles.locationContainer}>
      <Text style={styles.locationLabel}>SELECT LOCATION</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.locationScrollContent}
      >
        {ETHIOPIAN_LOCATIONS.map((location: Location) => (
          <TouchableOpacity
            key={location.id}
            style={[
              styles.locationChip,
              selectedLocation === location.id && styles.locationChipSelected
            ]}
            onPress={() => onLocationSelect(location.id)}
          >
            <Text style={[
              styles.locationChipText,
              selectedLocation === location.id && styles.locationChipTextSelected
            ]}>
              {location.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  locationContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  locationLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6B7280",
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  locationScrollContent: {
    paddingHorizontal: 4,
  },
  locationChip: {
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  locationChipSelected: {
    backgroundColor: "#0369A1",
    borderColor: "#0369A1",
  },
  locationChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },
  locationChipTextSelected: {
    color: "#FFFFFF",
  },
});
