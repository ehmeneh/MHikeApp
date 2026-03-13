import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import BackButton from "../components/BackButton";

export default function HikeDetailScreen({ route, navigation }) {
  const { hike } = route.params;

  const InfoItem = ({ label, value, icon }) => (
    <View style={styles.item}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={20} color="#374151" />
      </View>
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value || "N/A"}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <Text style={styles.title}>{hike.name}</Text>
        <View style={styles.locRow}>
          <Ionicons name="location-sharp" size={18} color="#2E7D32" />
          <Text style={styles.locText}>{hike.location}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.grid}>
          <InfoItem icon="calendar-outline" label="Date" value={hike.date} />
          <InfoItem
            icon="walk-outline"
            label="Distance"
            value={`${hike.length} km`}
          />
          <InfoItem
            icon="bar-chart-outline"
            label="Difficulty"
            value={hike.difficulty}
          />
          <InfoItem icon="car-outline" label="Parking" value={hike.parking} />
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionHeader}>Description</Text>
        <Text style={styles.desc}>
          {hike.description || "No additional details provided."}
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate("EditHike", { hike })}
        >
          <Text style={styles.editText}>Edit Hike</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  title: { fontSize: 32, fontWeight: "800", color: "#111", marginBottom: 8 },
  locRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  locText: { fontSize: 16, color: "#6B7280", marginLeft: 6, fontWeight: "500" },
  divider: { height: 1, backgroundColor: "#F3F4F6", marginVertical: 20 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  item: {
    width: "50%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  label: {
    fontSize: 12,
    color: "#9CA3AF",
    textTransform: "uppercase",
    fontWeight: "600",
  },
  value: { fontSize: 16, fontWeight: "600", color: "#111" },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    color: "#111",
  },
  desc: { fontSize: 16, color: "#4B5563", lineHeight: 24 },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: "#F3F4F6" },
  editBtn: {
    backgroundColor: "#F3F4F6",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  editText: { color: "#111", fontWeight: "700", fontSize: 16 },
});
