import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { WeatherAlert } from "@/types/alert";
import { getSeverityColor, getSeverityBackgroundColor } from "@/utils/alertUtils";

interface AlertDetailsModalProps {
  visible: boolean;
  alert: WeatherAlert | null;
  onClose: () => void;
}

export function AlertDetailsModal({ visible, alert, onClose }: AlertDetailsModalProps) {
  if (!alert) return null;

  const deriveAlertType = (title: string, providedType?: string): string => {
    if (providedType) return providedType;

    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('heat') || lowerTitle.includes('hot')) return 'heat';
    if (lowerTitle.includes('rain') || lowerTitle.includes('flood')) return 'rainfall';
    if (lowerTitle.includes('wind') || lowerTitle.includes('gust')) return 'wind';
    if (lowerTitle.includes('cold') || lowerTitle.includes('frost') || lowerTitle.includes('freeze')) return 'cold';
    if (lowerTitle.includes('drought') || lowerTitle.includes('dry')) return 'drought';
    if (lowerTitle.includes('storm') || lowerTitle.includes('thunder')) return 'storm';
    return 'general';
  };

  const alertType = deriveAlertType(alert.title, alert.type);

  const getRecommendations = (type: string): string[] => {
    const alertType = (type || '').toLowerCase();
    switch (alertType) {
      case "heat":
        return [
          "Stay hydrated - drink plenty of water throughout the day",
          "Avoid outdoor activities during peak heat hours (11 AM - 3 PM)",
          "Wear light-colored, loose-fitting clothing",
          "Check on elderly neighbors and vulnerable individuals",
          "Ensure livestock have adequate shade and water",
          "Delay heavy agricultural work to cooler hours",
        ];
      case "rainfall":
        return [
          "Secure loose outdoor items and equipment",
          "Clear drainage systems to prevent flooding",
          "Avoid crossing flooded areas or streams",
          "Delay planting or harvesting activities",
          "Protect stored crops from moisture damage",
          "Monitor weather updates regularly",
        ];
      case "wind":
        return [
          "Secure or bring indoors loose objects",
          "Avoid working under tall trees or structures",
          "Delay crop spraying activities",
          "Check and secure greenhouse structures",
          "Postpone outdoor market activities",
          "Stay away from power lines",
        ];
      case "cold":
        return [
          "Protect sensitive crops with covers",
          "Bring livestock to sheltered areas",
          "Ensure adequate heating for animals",
          "Protect water pipes from freezing",
          "Wear warm, layered clothing",
          "Check on vulnerable community members",
        ];
      case "drought":
        return [
          "Implement water conservation measures",
          "Prioritize irrigation for critical crops",
          "Consider drought-resistant crop varieties",
          "Monitor soil moisture levels closely",
          "Reduce livestock numbers if necessary",
          "Store water for emergency use",
        ];
      case "storm":
        return [
          "Stay indoors during the storm",
          "Secure all outdoor equipment and structures",
          "Avoid using electrical appliances",
          "Keep emergency supplies ready",
          "Monitor weather updates continuously",
          "Have evacuation plan ready if needed",
        ];
      default:
        return [
          "Stay informed about weather conditions",
          "Follow local authority guidance",
          "Take necessary precautions",
          "Monitor updates regularly",
        ];
    }
  };

  const getAffectedActivities = (type: string): string[] => {
    const alertType = (type || '').toLowerCase();
    switch (alertType) {
      case "heat":
        return ["Outdoor farming", "Livestock grazing", "Crop spraying", "Heavy labor"];
      case "rainfall":
        return ["Planting", "Harvesting", "Soil preparation", "Outdoor markets"];
      case "wind":
        return ["Crop spraying", "Greenhouse work", "Tree pruning", "Outdoor construction"];
      case "cold":
        return ["Early morning farming", "Irrigation", "Planting sensitive crops"];
      case "drought":
        return ["Planting", "Irrigation", "Livestock management"];
      case "storm":
        return ["All outdoor activities", "Transportation", "Market operations"];
      default:
        return ["Various outdoor activities"];
    }
  };

  const recommendations = getRecommendations(alertType);
  const affectedActivities = getAffectedActivities(alertType);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.modalHeader}>
              <View style={styles.headerTop}>
                <View
                  style={[
                    styles.severityBadge,
                    { backgroundColor: getSeverityColor(alert.severity) },
                  ]}
                >
                  <Text style={styles.severityText}>{alert.severity.toUpperCase()}</Text>
                </View>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.modalTitle}>{alert.title}</Text>
              <Text style={styles.alertType}>
                {alertType.charAt(0).toUpperCase() + alertType.slice(1)} Alert
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📋 Alert Information</Text>
              <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Location:</Text>
                  <Text style={styles.infoValue}>{alert.location}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Valid Until:</Text>
                  <Text style={styles.infoValue}>{alert.validUntil}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Issued:</Text>
                  <Text style={styles.infoValue}>
                    {new Date().toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📝 Description</Text>
              <View
                style={[
                  styles.descriptionCard,
                  { backgroundColor: getSeverityBackgroundColor(alert.severity) },
                ]}
              >
                <Text style={styles.descriptionText}>{alert.description}</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>⚠️ Affected Activities</Text>
              <View style={styles.listCard}>
                {affectedActivities.map((activity, index) => (
                  <View key={index} style={styles.listItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.listItemText}>{activity}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>💡 Safety Recommendations</Text>
              <View style={styles.listCard}>
                {recommendations.map((recommendation, index) => (
                  <View key={index} style={styles.recommendationItem}>
                    <Text style={styles.recommendationNumber}>{index + 1}</Text>
                    <Text style={styles.recommendationText}>{recommendation}</Text>
                  </View>
                ))}
              </View>
            </View>

            <TouchableOpacity style={styles.acknowledgeButton} onPress={onClose}>
              <Text style={styles.acknowledgeButtonText}>✓ Acknowledge & Close</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    marginBottom: 24,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonText: {
    fontSize: 20,
    color: "#6B7280",
    fontWeight: "600",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  alertType: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 14,
    color: "#1F2937",
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
  },
  descriptionCard: {
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#0369A1",
  },
  descriptionText: {
    fontSize: 15,
    color: "#374151",
    lineHeight: 22,
  },
  listCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  listItem: {
    flexDirection: "row",
    marginBottom: 8,
  },
  bullet: {
    fontSize: 16,
    color: "#0369A1",
    marginRight: 8,
    fontWeight: "700",
  },
  listItemText: {
    fontSize: 14,
    color: "#4B5563",
    flex: 1,
    lineHeight: 20,
  },
  recommendationItem: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "flex-start",
  },
  recommendationNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#0369A1",
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 24,
    marginRight: 12,
  },
  recommendationText: {
    fontSize: 14,
    color: "#374151",
    flex: 1,
    lineHeight: 20,
  },
  acknowledgeButton: {
    backgroundColor: "#0369A1",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  acknowledgeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
