import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useEffect } from "react";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { getToken,deleteToken } from "../component/tokenstore";
const API = "http://192.168.0.104:5000/api";

export default function Home({ navigation }) {
  useEffect(() => {
    const verify = async () => {
      try {
        const token =await getToken()
        await axios.get(`${API}/verify-token`, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        await deleteToken();
        navigation.replace("Login");
      }
    };
    verify();
  }, []);

  const logout = async () => {
    await deleteToken();
    navigation.replace("Login");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome 👋</Text>
        <Text style={styles.text}>You are successfully logged in.</Text>

        <TouchableOpacity style={styles.button} onPress={logout}>
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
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
