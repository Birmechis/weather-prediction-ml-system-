import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";

type User = {
  user_id: string;
  name: string;
  email: string;
  role: string;
  location: string;
  created_at: string;
};

type AccountInfoProps = {
  user: User | null;
  isEditing: boolean;
  editedLocation: string;
  onLocationChange: (location: string) => void;
  onEditPress: () => void;
  onSavePress: () => void;
  onCancelPress: () => void;
  isSaving: boolean;
};

export default function AccountInfo({
  user,
  isEditing,
  editedLocation,
  onLocationChange,
  onEditPress,
  onSavePress,
  onCancelPress,
  isSaving,
}: AccountInfoProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Account Information</Text>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{user?.email || "N/A"}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Location</Text>
          {isEditing ? (
            <TextInput
              style={styles.locationInput}
              value={editedLocation}
              onChangeText={onLocationChange}
              placeholder="Location"
            />
          ) : (
            <Text style={styles.infoValue}>{user?.location || "N/A"}</Text>
          )}
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Member Since</Text>
          <Text style={styles.infoValue}>
            {user?.created_at
              ? new Date(user.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })
              : "N/A"}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>User ID</Text>
          <Text style={styles.infoValueSmall}>
            {user?.user_id?.substring(0, 8) || "N/A"}...
          </Text>
        </View>
      </View>

      {isEditing ? (
        <View style={styles.editButtons}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={onCancelPress}
            disabled={isSaving}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.saveButton, isSaving && styles.saveButtonDisabled]}
            onPress={onSavePress}
            disabled={isSaving}
          >
            {isSaving ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.saveButtonText}>Save Changes</Text>
            )}
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.editProfileButton} onPress={onEditPress}>
          <Text style={styles.editProfileButtonText}>✏️ Edit Profile</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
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
  },
  infoValueSmall: {
    fontSize: 12,
    color: "#1F2937",
    fontWeight: "600",
  },
  locationInput: {
    fontSize: 14,
    color: "#1F2937",
    fontWeight: "600",
    borderBottomWidth: 1,
    borderBottomColor: "#0369A1",
    paddingVertical: 2,
    minWidth: 120,
    textAlign: "right",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
  },
  editProfileButton: {
    backgroundColor: "#0369A1",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  editProfileButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  editButtons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#F3F4F6",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6B7280",
  },
  saveButton: {
    backgroundColor: "#0369A1",
  },
  saveButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
});
