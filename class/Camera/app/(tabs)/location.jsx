import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import * as Location from "expo-location";
import MapView, { Marker } from "react-native-maps";

export default function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [region, setRegion] = useState({
    latitude: 23.0225,
    longitude: 72.5714,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });
  const [address, setAddress] = useState("Tap a button to find your location");
  const [loading, setLoading] = useState(false);
  const [tracking, setTracking] = useState(false);
  const [watchSubscription, setWatchSubscription] = useState(null);

  useEffect(() => {
    return () => {
      if (watchSubscription) {
        watchSubscription.remove();
      }
    };
  }, [watchSubscription]);

  const updateLocation = async (coords) => {
    const { latitude, longitude } = coords;

    setLocation({ latitude, longitude });
    setRegion({
      latitude,
      longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });

    try {
      const [resolvedAddress] = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (resolvedAddress) {
        const compactAddress = [
          resolvedAddress.name,
          resolvedAddress.street,
          resolvedAddress.city,
          resolvedAddress.region,
          resolvedAddress.country,
        ]
          .filter(Boolean)
          .join(", ");

        setAddress(compactAddress || "Address not available");
      } else {
        setAddress("Address not available");
      }
    } catch (error) {
      console.log("Reverse geocode error:", error);
      setAddress("Address not available");
    }
  };

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location permission is required.");
        setAddress("Location permission was denied");
        return;
      }

      setLoading(true);
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      await updateLocation(currentLocation.coords);
    } catch (error) {
      console.log("Location error:", error);
      Alert.alert("Error", "Unable to get your location right now.");
    } finally {
      setLoading(false);
    }
  };

  const toggleTracking = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location permission is required.");
        return;
      }

      if (watchSubscription) {
        watchSubscription.remove();
        setWatchSubscription(null);
        setTracking(false);
        return;
      }

      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (position) => {
          updateLocation(position.coords);
        }
      );

      setWatchSubscription(subscription);
      setTracking(true);
    } catch (error) {
      console.log("Tracking error:", error);
      Alert.alert("Error", "Unable to start live tracking.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Current Location on Map</Text>

      <MapView
        style={styles.map}
        region={region}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {location && (
          <Marker
            coordinate={location}
            title="You are here"
            description="Current Location"
          />
        )}
      </MapView>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Current address</Text>
        <Text style={styles.infoValue}>{address}</Text>
        {location && (
          <Text style={styles.infoValue}>
            {`Lat: ${location.latitude.toFixed(4)}  Long: ${location.longitude.toFixed(4)}`}
          </Text>
        )}
      </View>

      <View style={styles.buttonRow}>
        <Pressable style={styles.button} onPress={getCurrentLocation}>
          <Text style={styles.buttonText}>
            {loading ? "Finding..." : "Get Current Location"}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.button, tracking ? styles.secondaryButton : styles.primaryButton]}
          onPress={toggleTracking}
        >
          <Text style={styles.buttonText}>
            {tracking ? "Stop Tracking" : "Start Tracking"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  title: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 15,
  },
  map: {
    flex: 1,
    marginHorizontal: 10,
    borderRadius: 15,
  },
  infoCard: {
    marginHorizontal: 10,
    marginVertical: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  infoLabel: {
    fontSize: 12,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: "#222",
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
    marginBottom: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 4,
  },
  primaryButton: {
    backgroundColor: "#4CAF50",
  },
  secondaryButton: {
    backgroundColor: "#e74c3c",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});