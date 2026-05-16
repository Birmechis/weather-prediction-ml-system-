import { useState, useEffect } from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AlertTab, AlertThresholds } from "@/types/alert";
import { useWeatherAlerts } from "@/hooks/useWeatherAlerts";
import { alertTypes, severityTypes, AlertType, SeverityType } from "@/utils/alertUtils";
import {
  FilterDropdown,
  AlertList,
  SettingsPanel,
} from "@/components/alert";
import { incrementAlertsReceived } from "@/utils/activityTracker";

export default function Alert() {
  const [activeTab, setActiveTab] = useState<AlertTab>("Active Alerts");
  const [filterType, setFilterType] = useState<AlertType>("All Types");
  const [filterSeverity, setFilterSeverity] = useState<SeverityType>("All Severity");
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showSeverityDropdown, setShowSeverityDropdown] = useState(false);

  const [thresholds, setThresholds] = useState<AlertThresholds>({
    highTemp: "30",
    lowTemp: "5",
    heavyRainfall: "30",
    highWind: "50",
  });

  const { loading, alertHistory, realAlerts } = useWeatherAlerts(thresholds);

  useEffect(() => {
    if (!loading && realAlerts.length > 0) {
      incrementAlertsReceived();
    }
  }, [loading, realAlerts.length]);

  const handleClearFilters = () => {
    setFilterType("All Types");
    setFilterSeverity("All Severity");
  };

  const severityDisplayFormatter = (severity: string) => {
    return severity === "All Severity"
      ? "All Severity"
      : severity.charAt(0).toUpperCase() + severity.slice(1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Weather Alerts</Text>
          <Text style={styles.headerSubtitle}>
            Early warning system for extreme weather conditions
          </Text>
        </View>

        <View style={styles.tabsContainer}>
          {(["Active Alerts", "History", "Settings"] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.filtersContainer}>
          <FilterDropdown
            options={[...alertTypes]}
            selectedValue={filterType}
            onSelect={(value) => setFilterType(value as AlertType)}
            isOpen={showTypeDropdown}
            onToggle={() => {
              setShowTypeDropdown(!showTypeDropdown);
              setShowSeverityDropdown(false);
            }}
            required
          />
          <FilterDropdown
            options={[...severityTypes]}
            selectedValue={filterSeverity}
            onSelect={(value) => setFilterSeverity(value as SeverityType)}
            isOpen={showSeverityDropdown}
            onToggle={() => {
              setShowSeverityDropdown(!showSeverityDropdown);
              setShowTypeDropdown(false);
            }}
            displayFormatter={severityDisplayFormatter}
            required
          />
        </View>

        {activeTab === "Active Alerts" && (
          <AlertList
            alerts={realAlerts}
            loading={loading}
            filterType={filterType}
            filterSeverity={filterSeverity}
            title="Active Weather Alerts"
            emptyMessage={
              filterType !== "All Types" || filterSeverity !== "All Severity"
                ? `No ${filterType !== "All Types" ? filterType.toLowerCase() : ""} alerts${filterSeverity !== "All Severity" ? ` with ${filterSeverity} severity` : ""} found.`
                : "No active weather alerts for your locations. Conditions are normal."
            }
            onClearFilters={handleClearFilters}
            showClearFilters={filterType !== "All Types" || filterSeverity !== "All Severity"}
          />
        )}

        {activeTab === "History" && (
          <AlertList
            alerts={alertHistory}
            filterType={filterType}
            filterSeverity={filterSeverity}
            title={`Past Alerts (${alertHistory.length})`}
            emptyMessage={`No historical ${filterType !== "All Types" ? filterType.toLowerCase() : ""} alerts${filterSeverity !== "All Severity" ? ` with ${filterSeverity} severity` : ""} found.`}
            onClearFilters={handleClearFilters}
            showClearFilters={filterType !== "All Types" || filterSeverity !== "All Severity"}
          />
        )}

        {activeTab === "Settings" && (
          <SettingsPanel
            thresholds={thresholds}
            onThresholdsChange={setThresholds}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4F8",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#0369A1",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6B7280",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  filtersContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
    zIndex: 10,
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
  filterText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
  filterArrow: {
    fontSize: 12,
    color: "#6B7280",
    marginLeft: 8,
  },
  filterWrapper: {
    flex: 1,
    position: "relative",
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
  clearFiltersText: {
    fontSize: 14,
    color: "#0369A1",
    fontWeight: "600",
    marginTop: 8,
  },
  alertsList: {
    gap: 16,
  },
  alertCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  alertHeader: {
    marginBottom: 12,
  },
  severityBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  alertDescription: {
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
    marginBottom: 16,
  },
  alertFooter: {
    marginBottom: 16,
  },
  alertInfo: {
    flexDirection: "row",
    marginBottom: 8,
  },
  alertInfoLabel: {
    fontSize: 13,
    color: "#6B7280",
    marginRight: 8,
    width: 80,
  },
  alertInfoValue: {
    fontSize: 13,
    color: "#1F2937",
    fontWeight: "500",
    flex: 1,
  },
  viewDetailsButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0369A1",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: "#6B7280",
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: "#6B7280",
  },
  activeAlertsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 16,
  },
  noAlertsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  noAlertsText: {
    fontSize: 16,
    color: "#374151",
    textAlign: "center",
    marginBottom: 12,
  },
  weatherSummaryText: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
  },
  historySectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 16,
  },
  settingsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
  },
  settingsHeader: {
    marginBottom: 24,
  },
  settingsTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  settingsSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#1F2937",
  },
  saveButton: {
    backgroundColor: "#0369A1",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    marginTop: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
