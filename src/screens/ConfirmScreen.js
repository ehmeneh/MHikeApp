import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { insertHike } from "../db/database";
import BackButton from "../components/BackButton";

export default function ConfirmScreen({ route, navigation }) {
  const { hikeData } = route.params || {};

  if (!hikeData) {
    return (
      <View style={styles.container}>
        <BackButton navigation={navigation} />
        <Text>No data to confirm.</Text>
      </View>
    );
  }

  const handleSave = () => {
    const safeHike = {
      ...hikeData,
      length: Number(hikeData.length),   
      weather: hikeData.weather || "",   
      groupSize: hikeData.groupSize
        ? Number(hikeData.groupSize)
        : 0,                               
    };

    console.log("Saving hike:", safeHike); 

    insertHike(safeHike, (result) => {
      console.log("Insert result:", result);

      if (result && result.insertId) {
        Alert.alert("Success", "Hike saved successfully!", [
          {
            text: "OK",
            onPress: () =>
              navigation.navigate("Home", {
                refreshKey: Date.now(),
              }),
          },
        ]);
      } else {
        Alert.alert("Error", "Save failed (no insertId).");
      }
    });
  };

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation} />

      <Text style={styles.header}>Please confirm details:</Text>

      <Text>Name: {hikeData.name}</Text>
      <Text>Location: {hikeData.location}</Text>
      <Text>Date: {hikeData.date}</Text>
      <Text>Parking: {hikeData.parking}</Text>
      <Text>Difficulty: {hikeData.difficulty}</Text>
      <Text>Length: {hikeData.length} km</Text>
      <Text>Weather: {hikeData.weather || "N/A"}</Text>
      <Text>Group Size: {hikeData.groupSize || "N/A"}</Text>
      <Text>Description: {hikeData.description || "N/A"}</Text>

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>CONFIRM & SAVE</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#FFFFFF" },
  header: { fontSize: 20, fontWeight: "800", marginBottom: 16 },
  btn: {
    marginTop: 30,
    backgroundColor: "#2196F3",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  btnText: { color: "white", fontSize: 16, fontWeight: "800" },
});
