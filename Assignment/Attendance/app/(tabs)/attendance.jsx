import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function Attendance() {
  const params = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Attendance Submitted</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Employee Details</Text>

          <Text style={styles.label}>Employee Name</Text>
          <Text style={styles.value}>{params.employeeName}</Text>

          <Text style={styles.label}>Date</Text>
          <Text style={styles.value}>{params.date}</Text>

          <Text style={styles.label}>Time</Text>
          <Text style={styles.value}>{params.time}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Location</Text>

          <Text style={styles.label}>Latitude</Text>
          <Text style={styles.value}>{params.latitude}</Text>

          <Text style={styles.label}>Longitude</Text>
          <Text style={styles.value}>{params.longitude}</Text>

          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>{params.address}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Selfie</Text>

          <Image
            source={{ uri: params.selfie }}
            style={styles.image}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("/(tabs)/Home")}
        >
          <Text style={styles.buttonText}>Back to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fa",
    padding: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
    marginVertical: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 18,
    marginBottom: 20,
    elevation: 4,
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 15,
  },

  label: {
    fontWeight: "600",
    fontSize: 15,
    color: "#666",
    marginTop: 8,
  },

  value: {
    fontSize: 16,
    color: "#222",
    marginTop: 3,
  },

  image: {
    width: "100%",
    height: 350,
    borderRadius: 12,
  },

  button: {
    backgroundColor: "#28a745",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});