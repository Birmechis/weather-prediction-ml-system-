import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAuth } from "../../contexts/AuthContext";
import ProfileHeader from "../../components/profile/ProfileHeader";
import AccountInfo from "../../components/profile/AccountInfo";
import ActivityStats from "../../components/profile/ActivityStats";
import { updateUserProfile, ETHIOPIAN_LOCATIONS } from "../../api/client";
import { getActivityStats, ActivityStats as ActivityStatsType } from "../../utils/activityTracker";

export default function Profile() {
  const { user, token, signOut, updateUser, refreshUser } = useAuth();
  const router = useRouter();

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || "");
  const [editedLocation, setEditedLocation] = useState(user?.location || "");
  const [isSaving, setIsSaving] = useState(false);

  const [activityStats, setActivityStats] = useState<ActivityStatsType>({
    forecastsViewed: 0,
    alertsReceived: 0,
    mapViews: 0,
    tipsRead: 0,
  });

  useEffect(() => {
    loadActivityStats();
  }, []);

  useEffect(() => {
    setEditedName(user?.name || "");
    setEditedLocation(user?.location || "");
  }, [user]);

  const loadActivityStats = async () => {
    try {
      const stats = await getActivityStats();
      setActivityStats(stats);
    } catch (error) {
      console.error("Failed to load activity stats:", error);
    }
  };

  const handleSaveProfile = async () => {
    if (!token) {
      Alert.alert("Error", "You must be logged in to update your profile");
      return;
    }

    const validLocation = ETHIOPIAN_LOCATIONS.find(
      loc => loc.name.toLowerCase() === editedLocation.toLowerCase()
    );

    if (!validLocation) {
      Alert.alert(
        "Invalid Location",
        `Please select a valid location from East Hararghe woredas:\n${ETHIOPIAN_LOCATIONS.map(l => l.name).join(", ")}`
      );
      return;
    }

    setIsSaving(true);
    try {
      const updates: { full_name?: string; location?: string } = {};

      if (editedName !== user?.name) {
        updates.full_name = editedName;
      }

      if (validLocation.name !== user?.location) {
        updates.location = validLocation.name;
      }

      if (Object.keys(updates).length === 0) {
        Alert.alert("No Changes", "No changes were made to your profile");
        setIsEditing(false);
        return;
      }

      await updateUserProfile(token, updates);

      updateUser({
        name: editedName,
        location: validLocation.name,
      });

      Alert.alert("Success", "Profile updated successfully");
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save profile:", error);
      const message = error instanceof Error ? error.message : "Failed to update profile. Please try again.";
      Alert.alert("Error", message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedName(user?.name || "");
    setEditedLocation(user?.location || "");
    setIsEditing(false);
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await signOut();
            router.replace("/(auth)/login");
          } catch (error) {
            console.error("Logout error:", error);
            Alert.alert("Error", "Failed to logout. Please try again.");
          }
        },
      },
    ]);
  };

  const handleRefreshProfile = async () => {
    try {
      await refreshUser();
      Alert.alert("Success", "Profile refreshed successfully");
    } catch (error) {
      console.error("Failed to refresh profile:", error);
      Alert.alert("Error", "Failed to refresh profile");
    }
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0369A1" />
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ProfileHeader
          user={user}
          isEditing={isEditing}
          editedName={editedName}
          onNameChange={setEditedName}
        />

        <AccountInfo
          user={user}
          isEditing={isEditing}
          editedLocation={editedLocation}
          onLocationChange={setEditedLocation}
          onEditPress={() => setIsEditing(true)}
          onSavePress={handleSaveProfile}
          onCancelPress={handleCancelEdit}
          isSaving={isSaving}
        />

        <ActivityStats
          forecastsViewed={activityStats.forecastsViewed}
          alertsReceived={activityStats.alertsReceived}
          mapViews={activityStats.mapViews}
          tipsRead={activityStats.tipsRead}
        />

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={handleRefreshProfile}
        >
          <Text style={styles.refreshButtonText}>🔄 Refresh Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>East Hararghe Weather Forecast System</Text>
          <Text style={styles.footerSubtext}>
            Powered by ML • Made with love for farmers
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#6B7280",
  },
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
  refreshButton: {
    backgroundColor: "#10B981",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  refreshButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  logoutButton: {
    backgroundColor: "#EF4444",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: "#9CA3AF",
  },
});
