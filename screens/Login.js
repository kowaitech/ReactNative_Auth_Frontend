import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { saveToken } from "../component/tokenstore";

const API = "http://192.168.0.104:5000/api";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


//   const login = async () => {
//   try {
//     const res = await axios.post(`${API}/login`, { email, password });
//     setError(""); 
//     localStorage.setItem("token", res.data.token);
//     navigation.navigate("/"); 
//   } catch (err) {
//     console.log(err);
//     setError("Invalid email or password");
//   }
// };

const login = async () => {
  try {
    const res = await axios.post(`${API}/login`, { email, password });

    setError(""); 
     await saveToken(res.data.token);

    navigation.replace("Home"); 
  } catch (err) {
    console.log(err);
    setError("Invalid email or password");
  }
};

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TextInput style={styles.input} placeholder="Email" onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry onChangeText={setPassword} />

        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.switch} onPress={() => navigation.navigate("Register")}>
          Don’t have an account? Register
        </Text>
      </View>
    </View>
  );
}


const sharedStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffb703",
  },
  card: {
    width: "85%",
    padding: 30,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 15,
    color: "#1f2937",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#fb8500",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  switch: {
    marginTop: 15,
    color: "#065f46",
    fontWeight: "600",
  },
  error: {
    color: "#b91c1c",
    marginBottom: 10,
  },
  text: {
    marginBottom: 20,
    color: "#1f2937",
  },
});

const styles = sharedStyles;
