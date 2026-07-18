import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, FlatList, TextInput, View } from 'react-native';
import App from './settings';


const users = [
  { id: '1', name: 'Rajesh' },
  { id: '2', name: 'Priya' },
  { id: '3', name: 'Aman' },
  { id: '4', name: 'Sneha' },
  { id: '5', name: 'Rohit' },
  { id: '6', name: 'Vikash' },
  { id: '7', name: 'Sumit' },
];


export default function setting() {

  function handlePress() {
    console.log("Pressed Again and again");

    Alert.alert("Success", "Logged In");
  }
  const [name, setName] = useState('');


  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#c6f2f2",
        padding: 20,
        // justifyContent: "center",
        // alignItems: "center"
      }}
    >
      <View style={styles.container}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
        />
        <Text style={styles.output}>Entered: {name || 'kyooon kuch nhi hai'}</Text>
      </View>

      <View>
        <Text>Data Mapping</Text>

        <FlatList
          data={users}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Text>{item.name}</Text>
          )}
        />
      </View>

      <Text style={{
        backgroundColor: "#497575",
        textAlign: "center",
        padding: 10,
        marginTop: 20,
        fontSize: 20,
        color: "#fff",
        borderRadius: 10,
        marginBottom: 20
      }}>setting</Text>

      <Button
        title="Press Me"
        onPress={() => alert("Pressed")}
      />

      <Button
        title="Login"
        onPress={handlePress}
      />
      {/* <view>

      <pressable>

      </pressable>
      </view> */}
    </View>
  );
}



const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 80, backgroundColor: '#c6f2f2' },
  label: { fontSize: 18, marginBottom: 8, fontWeight: '600' },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  output: { marginTop: 15, fontSize: 16 },
});

// export default App;

