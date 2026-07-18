import React, { useRef, useState, useEffect } from "react";
 import {
    View,
    Button,
    StyleSheet,
    Image,
    FlatList,
    Text,
    Pressable,
} from "react-native";
import {
    CameraView,
    useCameraPermissions,
} from "expo-camera";

export default function App() {
    const cameraRef = useRef(null);

    const [facing, setFacing] = useState("back");
    const [torch, setTorch] = useState(false);
    const [disco, setDisco] = useState(false);
    const [zoom, setZoom] = useState(0);
    const [photos, setPhotos] = useState([]);

    const [permission, requestPermission] = useCameraPermissions();
    useEffect(() => {
        let interval;

        if (disco) {
            interval = setInterval(() => {
                setTorch((prev) => !prev);
            }, 200); // Toggle every 200ms
        } else {
            setTorch(false);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [disco]);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Text style={styles.permissionText}>
                    Camera permission is required.
                </Text>

                <Button
                    title="Grant Camera Permission"
                    onPress={requestPermission}
                />
            </View>
        );
    }

    const takePhoto = async () => {
        if (cameraRef.current) {
            try {
                const result = await cameraRef.current.takePictureAsync();

                setPhotos((prevPhotos) => [...prevPhotos, result.uri]);

                console.log(result.uri);
            } catch (error) {
                console.log(error);
            }
        }
    };
    const deletePhoto = (indexToDelete) => {
        setPhotos((prevPhotos) =>
            prevPhotos.filter((_, index) => index !== indexToDelete)
        );
    };
    const zoomIn = () => {
        setZoom((prev) => Math.min(prev + 0.1, 1));
    };

    const zoomOut = () => {
        setZoom((prev) => Math.max(prev - 0.1, 0));
    };

    return (
        <View style={styles.container}>
            {/* Camera */}
            <CameraView
                ref={cameraRef}
                style={styles.camera}
                facing={facing}
                enableTorch={torch}
                zoom={zoom}
            />
            {/* Buttons */}
            <View style={styles.buttons}>
                <Button
                    title="📸 Capture"
                    onPress={takePhoto}
                />

                <Button
                    title="🔄 Flip"
                    onPress={() =>
                        setFacing(facing === "back" ? "front" : "back")
                    }
                />

                <Button
                    title={torch ? "🔦 Off" : "🔦 On"}
                    onPress={() => setTorch(!torch)}
                />

                <Button
                    title={disco ? "🛑 Disco" : "🎉 Disco"}
                    onPress={() => setDisco(!disco)}
                />

                <Button
                    title="➖ Zoom"
                    onPress={zoomOut}
                />

                <Button
                    title="➕ Zoom"
                    onPress={zoomIn}
                />
            </View>

            {/* Gallery */}
            <FlatList
                data={photos}
                horizontal
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={styles.gallery}
                renderItem={({ item, index }) => (
                    <View style={styles.imageContainer}>
                        <Image
                            source={{ uri: item }}
                            style={styles.image}
                        />

                        <Pressable
                            style={styles.deleteButton}
                            onPress={() => deletePhoto(index)}
                        >
                            <Text style={styles.deleteText}>✕</Text>
                        </Pressable>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        No photos captured yet.
                    </Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111827",
    },

    permissionContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#111827",
        paddingHorizontal: 20,
    },

    permissionText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 20,
        textAlign: "center",
    },

    camera: {
        flex: 1,
        margin: 10,
        borderRadius: 20,
        overflow: "hidden",
        borderWidth: 2,
        borderColor: "#374151",
    },

    buttons: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-evenly",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 8,
        backgroundColor: "#1F2937",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        gap: 10,
    },

    gallery: {
        paddingVertical: 15,
        paddingHorizontal: 10,
        backgroundColor: "#111827",
    },

    imageContainer: {
        position: "relative",
        marginRight: 15,
        marginBottom: 10,
    },

    image: {
        width: 130,
        height: 190,
        borderRadius: 15,
        borderWidth: 2,
        borderColor: "#374151",
    },

    deleteButton: {
        position: "absolute",
        top: 8,
        right: 8,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "#EF4444",
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
    },

    deleteText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },

    emptyText: {
        color: "#9CA3AF",
        fontSize: 16,
        textAlign: "center",
        paddingVertical: 20,
    },
});