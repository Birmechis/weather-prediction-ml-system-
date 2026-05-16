import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { WeatherAlert, StoredAlert } from "@/types/alert";
import { getSeverityColor, getSeverityBackgroundColor } from "@/utils/alertUtils";
import { AlertDetailsModal } from "./AlertDetailsModal";

interface AlertCardProps {
  alert: WeatherAlert | StoredAlert;
}

const formatTimestamp = (timestamp?: string): string => {
  if (!timestamp) return "";
  
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString();
};

const formatExpirationTime = (expiresAt?: string): string => {
  if (!expiresAt) return "";
  
  const date = new Date(expiresAt);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  
  if (diffMs < 0) return "Expired";
  
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 60) return `Expires in ${diffMins}m`;
  if (diffHours < 24) return `Expires in ${diffHours}h`;
  return `Expires in ${diffDays}d`;
};

export function AlertCard({ alert }: AlertCardProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const storedAlert = alert as StoredAlert;
  const hasTimestamp = 'createdAt' in alert && alert.createdAt;
  const hasExpiration = 'expiresAt' in alert && alert.expiresAt;
  const isActive = 'isActive' in alert ? alert.isActive : true;

  return (
    <>
      <View
        style={[
          styles.alertCard,
          { backgroundColor: getSeverityBackgroundColor(alert.severity) },
          !isActive && styles.inactiveAlert,
        ]}
      >
        <View style={styles.alertHeader}>
          <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(alert.severity) }]}>
            <Text style={styles.severityText}>{alert.severity.toUpperCase()}</Text>
          </View>
          {hasTimestamp && (
            <Text style={styles.timestamp}>{formatTimestamp(storedAlert.createdAt)}</Text>
          )}
        </View>
        <Text style={styles.alertTitle}>
          {alert.title}
          {!isActive && <Text style={styles.expiredBadge}> (Expired)</Text>}
        </Text>
        <Text style={styles.alertDescription}>{alert.description}</Text>
        <View style={styles.alertFooter}>
          <View style={styles.alertInfo}>
            <Text style={styles.alertInfoLabel}>Location:</Text>
            <Text style={styles.alertInfoValue}>{alert.location}</Text>
          </View>
          <View style={styles.alertInfo}>
            <Text style={styles.alertInfoLabel}>Valid Until:</Text>
            <Text style={styles.alertInfoValue}>{alert.validUntil}</Text>
          </View>
          {hasExpiration && isActive && (
            <View style={styles.alertInfo}>
              <Text style={styles.alertInfoLabel}>Status:</Text>
              <Text style={[styles.alertInfoValue, styles.expirationText]}>
                {formatExpirationTime(storedAlert.expiresAt)}
              </Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={styles.viewDetailsButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.viewDetailsText}>View Details</Text>
        </TouchableOpacity>
      </View>

      <AlertDetailsModal
        visible={modalVisible}
        alert={alert}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  alertCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  alertHeader: {
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  timestamp: {
    fontSize: 11,
    color: "#6B7280",
    fontStyle: "italic",
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  expiredBadge: {
    fontSize: 14,
    color: "#9CA3AF",
    fontWeight: "500",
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
  expirationText: {
    color: "#059669",
    fontWeight: "600",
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
  inactiveAlert: {
    opacity: 0.7,
  },
});
