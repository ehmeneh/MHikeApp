import React, { useState, memo } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { updateHike } from "../db/database";
import BackButton from "../components/BackButton";

const InputField = memo(function InputField({
  label,
  placeholder,
  val,
  keyName,
  keyboard = "default",
  multi = false,
  onChange,
}) {
  return (
    <View style={styles.fieldBox}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multi && styles.textArea]}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={String(val ?? "")}
        keyboardType={keyboard}
        multiline={multi}
        onChangeText={(v) => onChange(keyName, v)}
      />
    </View>
  );
});

export default function EditHikeScreen({ route, navigation }) {
  const { hike } = route.params;

  const [form, setForm] = useState({
    id: hike.id,
    name: hike.name || "",
    location: hike.location || "",
    date: hike.date || "",
    parking: hike.parking || "Yes",
    length: String(hike.length || ""),
    difficulty: hike.difficulty || "Medium",
    description: hike.description || "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpdate = () => {
    if (!form.name || !form.location || !form.date || !form.length) {
      Alert.alert("Missing Info", "Please fill all required fields.");
      return;
    }

    updateHike(
      {
        ...form,
        length: Number(form.length),
      },
      () => {
        Alert.alert("Saved", "Hike updated.");
        navigation.navigate("HikeDetail", { hike: form });
      }
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
    >
      <BackButton navigation={navigation} />
      <Text style={styles.header}>Edit Details</Text>

      <InputField
        label="Name *"
        placeholder="e.g. John Track"
        val={form.name}
        keyName="name"
        onChange={handleChange}
      />
      <InputField
        label="Location *"
        placeholder="e.g. UK"
        val={form.location}
        keyName="location"
        onChange={handleChange}
      />

      <View style={styles.row}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <InputField
            label="Date *"
            placeholder="dd/mm/yyyy"
            val={form.date}
            keyName="date"
            onChange={handleChange}
          />
        </View>
        <View style={{ flex: 1 }}>
          <InputField
            label="Length (km) *"
            placeholder="0.0"
            val={form.length}
            keyName="length"
            keyboard="numeric"
            onChange={handleChange}
          />
        </View>
      </View>

      {/*  PARKING */}
      <View style={styles.fieldBox}>
        <Text style={styles.label}>Parking Available?</Text>
        <View style={styles.toggleRow}>
          {["Yes", "No"].map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[
                styles.toggleBtn,
                form.parking === opt && styles.toggleActive,
              ]}
              onPress={() => handleChange("parking", opt)}
            >
              <Text
                style={[
                  styles.toggleText,
                  form.parking === opt && styles.toggleTextActive,
                ]}
              >
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* DIFFICULTY */}
      <View style={styles.fieldBox}>
        <Text style={styles.label}>Difficulty</Text>
        <View style={styles.toggleRow}>
          {["Easy", "Medium", "Hard"].map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.toggleBtn,
                form.difficulty === level && styles.toggleActive,
              ]}
              onPress={() => handleChange("difficulty", level)}
            >
              <Text
                style={[
                  styles.toggleText,
                  form.difficulty === level && styles.toggleTextActive,
                ]}
              >
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <InputField
        label="Description (Optional)"
        placeholder="Notes..."
        val={form.description}
        keyName="description"
        multi={true}
        onChange={handleChange}
      />

      <TouchableOpacity style={styles.btn} onPress={handleUpdate}>
        <Text style={styles.btnText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", padding: 24 },

  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 24,
  },

  fieldBox: { marginBottom: 20 },

  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4B5563",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },

  input: {
    backgroundColor: "#F3F4F6",
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    color: "#111",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  textArea: {
    height: 100,
    textAlignVertical: "top",
  },

  row: {
    flexDirection: "row",
  },

  toggleRow: {
    flexDirection: "row",
    marginTop: 8,
  },

  toggleBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
    backgroundColor: "#E5E7EB",
    marginRight: 10,
  },

  toggleActive: {
    backgroundColor: "#111827",
  },

  toggleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },

  toggleTextActive: {
    color: "#FFFFFF",
  },

  btn: {
    marginTop: 30,
    backgroundColor: "#2E7D32", 
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
