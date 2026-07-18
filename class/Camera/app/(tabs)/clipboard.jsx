import {Alert, Pressable, View, Text, TextInput, StyleSheet } from "react-native";
import React,{useState} from "react";
import * as clipboard from "expo-clipboard";

export default function Clipboard() {
  const [copiedText, setCopiedText] = useState("");
  const [pastedText, setPastedText] = useState("");
  
  const handelTextToCopy = async() => {
    if (!copiedText.trim()) {
      Alert.alert("Please enter text to copy.");
      return;
    }
    await clipboard.setString(copiedText);
    Alert.alert("Copied to clipboard!");
  };

  const handelTextToPaste = async() => {
    const text = await clipboard.getStringAsync();
    if (!text) {
      Alert.alert("Clipboard is empty.");
      return;
    }else {
    setCopiedText(text);
    Alert.alert("paste!");}
    
  };                

  return (
    <View style={styles.permissionContainer}>
      <Text style={styles.permissionText}>Clipboard</Text>

      <TextInput
        style={styles.input}
        placeholder="type to copy"
        value={copiedText}
        onChangeText={setCopiedText}
      />

      <Pressable style={styles.button} onPress={handelTextToCopy}>
        <Text style={styles.buttonText}>Copy</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={handelTextToPaste}
      >
        <Text style={styles.buttonText}>Paste</Text>
      </Pressable>
    </View>

    // {
       
    //     text? (<Text style={styles.pastedText}>{text}</Text>) : null
    // }
  );
}

const styles = StyleSheet.create({
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111827",
  },
  permissionText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    color: "white",
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: "#3b82f6",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
    pastedText: {
    color: "white",
    fontSize: 16,
    marginTop: 10,
  },
});
