import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import { CameraView, useCameraPermissions } from "expo-camera";
import MapView, { Marker } from "react-native-maps";
import { router } from "expo-router";
export default function Home() {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [address, setAddress] = useState("");

  const [loadingLocation, setLoadingLocation] = useState(true);

  const [showCamera, setShowCamera] = useState(false);

  const [photo, setPhoto] = useState<any>(null);

  const cameraRef = useRef<CameraView>(null);

  const [permission, requestPermission] = useCameraPermissions();

  const employeeName = "Admin";

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      setLoadingLocation(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Location permission is required."
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const lat = location.coords.latitude;
      const lng = location.coords.longitude;

      setLatitude(lat);
      setLongitude(lng);

      const reverse = await Location.reverseGeocodeAsync({
        latitude: lat,
        longitude: lng,
      });

      if (reverse.length > 0) {
        const place = reverse[0];

        const fullAddress = `${place.name ?? ""}, ${place.street ?? ""
          }, ${place.city ?? ""}, ${place.region ?? ""}, ${place.country ?? ""
          }`;

        setAddress(fullAddress);
      }
    } catch (error) {
      Alert.alert("Error", "Unable to fetch location.");
    } finally {
      setLoadingLocation(false);
    }
  };

  const openCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();

      if (!result.granted) {
        Alert.alert("Camera permission denied");
        return;
      }
    }

    setShowCamera(true);
  };

  const capturePhoto = async () => {
    if (!cameraRef.current) return;

    const picture = await cameraRef.current.takePictureAsync();

    setPhoto(picture);

    setShowCamera(false);
  };

  const submitAttendance = () => {
    if (!latitude || !longitude) {
      Alert.alert("Error", "Location not available.");
      return;
    }

    if (!photo) {
      Alert.alert("Error", "Please capture a selfie.");
      return;
    }

    const attendance = {
      employeeName,

      latitude,

      longitude,

      address,

      selfie: photo.uri,

      date: new Date().toLocaleDateString(),

      time: new Date().toLocaleTimeString(),
    };

    router.push({
      pathname: "/(tabs)/attendance",
      params: {
        employeeName,
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        address,
        selfie: photo.uri,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
      },
    });
    Alert.alert(
      "Attendance Submitted",
      JSON.stringify(attendance, null, 2)
    );
  };

  if (showCamera) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <CameraView
          ref={cameraRef}
          style={{ flex: 1 }}
          facing="front"
        />

        <TouchableOpacity
          style={styles.captureButton}
          onPress={capturePhoto}
        >
          <Text style={styles.captureText}>Capture Selfie</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Employee Field Visit
        </Text>

        <View style={styles.card}>
          <Text style={styles.heading}>
            Employee Details
          </Text>

          <Text style={styles.label}>
            Name:
          </Text>

          <Text style={styles.value}>
            {employeeName}
          </Text>

          <Text style={styles.label}>
            Date:
          </Text>

          <Text style={styles.value}>
            {new Date().toLocaleDateString()}
          </Text>

          <Text style={styles.label}>
            Time:
          </Text>

          <Text style={styles.value}>
            {new Date().toLocaleTimeString()}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>
            Current Location
          </Text>

          {loadingLocation ? (
            <ActivityIndicator size="large" />
          ) : (
            <>
              <Text style={styles.label}>
                Latitude
              </Text>

              <Text style={styles.value}>
                {latitude}
              </Text>

              <Text style={styles.label}>
                Longitude
              </Text>

              <Text style={styles.value}>
                {longitude}
              </Text>

              <Text style={styles.label}>
                Address
              </Text>

              <Text style={styles.value}>
                {address}
              </Text>

              <TouchableOpacity
                style={styles.refreshButton}
                onPress={getCurrentLocation}
              >
                <Text style={styles.refreshText}>
                  Refresh Location
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {latitude && longitude && (
          <View style={styles.card}>
            <Text style={styles.heading}>
              Map
            </Text>

            <MapView
              style={styles.map}
              initialRegion={{
                latitude,
                longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={{
                  latitude,
                  longitude,
                }}
                title="Current Location"
              />
            </MapView>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.heading}>
            Selfie
          </Text>

          {photo ? (
            <>
              <Image
                source={{ uri: photo.uri }}
                style={styles.image}
              />

              <TouchableOpacity
                style={styles.retakeButton}
                onPress={() => {
                  setPhoto(null);
                  openCamera();
                }}
              >
                <Text style={styles.buttonText}>
                  Retake Selfie
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={openCamera}
            >
              <Text style={styles.buttonText}>
                Open Camera
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={submitAttendance}
        >
          <Text style={styles.submitText}>
            Submit Attendance
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#007AFF",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
    color: "#007AFF",
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#555",
    marginTop: 8,
  },

  value: {
    fontSize: 16,
    color: "#222",
    marginTop: 2,
  },

  map: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 10,
  },

  image: {
    width: "100%",
    height: 350,
    borderRadius: 12,
    marginBottom: 15,
  },

  cameraButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  retakeButton: {
    backgroundColor: "#ff9800",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  submitButton: {
    backgroundColor: "#28a745",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 40,
  },

  refreshButton: {
    backgroundColor: "#6c63ff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 18,
  },

  captureButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 40,
  },

  captureText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  refreshText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  submitText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});