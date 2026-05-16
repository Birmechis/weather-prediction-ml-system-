import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface FilterDropdownProps {
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  displayFormatter?: (value: string) => string;
  required?: boolean;
}

export function FilterDropdown({
  options,
  selectedValue,
  onSelect,
  isOpen,
  onToggle,
  displayFormatter = (v) => v,
  required = false,
}: FilterDropdownProps) {
  return (
    <View style={styles.filterWrapper}>
      <TouchableOpacity style={styles.filterButton} onPress={onToggle}>
        <View style={styles.filterContent}>
          <Text style={styles.filterText}>{displayFormatter(selectedValue)}</Text>
          {required && <Text style={styles.requiredIndicator}>*</Text>}
        </View>
        <Text style={styles.filterArrow}>{isOpen ? "▲" : "▼"}</Text>
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.dropdown}>
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.dropdownItem,
                selectedValue === option && styles.dropdownItemSelected,
              ]}
              onPress={() => onSelect(option)}
            >
              <Text
                style={[
                  styles.dropdownItemText,
                  selectedValue === option && styles.dropdownItemTextSelected,
                ]}
              >
                {displayFormatter(option)}
              </Text>
              {selectedValue === option && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  filterWrapper: {
    flex: 1,
    position: "relative",
    zIndex: 1,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  filterContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  filterText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
    flexShrink: 1,
  },
  requiredIndicator: {
    fontSize: 12,
    color: "#EF4444",
    fontWeight: "700",
    marginLeft: 3,
    lineHeight: 14,
  },
  filterArrow: {
    fontSize: 10,
    color: "#6B7280",
    marginLeft: 6,
  },
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginTop: 4,
    zIndex: 100,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  dropdownItemSelected: {
    backgroundColor: "#F0F9FF",
  },
  dropdownItemText: {
    fontSize: 14,
    color: "#374151",
  },
  dropdownItemTextSelected: {
    color: "#0369A1",
    fontWeight: "600",
  },
  checkmark: {
    fontSize: 14,
    color: "#0369A1",
    fontWeight: "600",
  },
});
