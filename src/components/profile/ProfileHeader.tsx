import { View, Text, StyleSheet, TextInput } from "react-native";

type User = {
  user_id: string;
  name: string;
  email: string;
  role: string;
  location: string;
  created_at: string;
};

type ProfileHeaderProps = {
  user: User | null;
  isEditing: boolean;
  editedName: string;
  onNameChange: (name: string) => void;
};

const getRoleBadgeColor = (role: string) => {
  switch (role) {
    case "official":
      return "#3B82F6";
    case "farmer":
      return "#10B981";
    case "resident":
      return "#6B7280";
    default:
      return "#6B7280";
  }
};

const getRoleIcon = (role: string) => {
  switch (role) {
    case "official":
      return "👔";
    case "farmer":
      return "🌾";
    case "resident":
      return "👤";
    default:
      return "👤";
  }
};

export default function ProfileHeader({
  user,
  isEditing,
  editedName,
  onNameChange,
}: ProfileHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </Text>
      </View>
      <View style={styles.headerInfo}>
        {isEditing ? (
          <TextInput
            style={styles.nameInput}
            value={editedName}
            onChangeText={onNameChange}
            placeholder="Full Name"
          />
        ) : (
          <Text style={styles.userName}>{user?.name || "User"}</Text>
        )}
        <View style={styles.roleBadge}>
          <Text style={styles.roleIcon}>{getRoleIcon(user?.role || "resident")}</Text>
          <Text
            style={[
              styles.roleText,
              { color: getRoleBadgeColor(user?.role || "resident") },
            ]}
          >
            {user?.role?.toUpperCase() || "RESIDENT"}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#0369A1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "700",
    color: "white",
  },
  headerInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  nameInput: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    borderBottomWidth: 2,
    borderBottomColor: "#0369A1",
    paddingVertical: 4,
    marginBottom: 8,
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  roleIcon: {
    fontSize: 16,
  },
  roleText: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
