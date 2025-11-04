import React from "react";
import { StyleSheet, ScrollView, View, Text,TouchableOpacity} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../_layout";

type Props = NativeStackScreenProps<RootStackParamList, "CoursDetail">;

export default function CoursDetailScreen({navigation, route }: Props) {
  const { title, description } = route.params;

  return (
    <View style={styles.container}>
    <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>←</Text>
    </TouchableOpacity>
     <Text style= {styles.title} >{JSON.stringify(title)}</Text>
     <Text style= {styles.description}>{JSON.stringify(description)}</Text>   
    </View>
  );
}

 const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    top: 16,
    left: 16,
    padding: 8,
    zIndex: 10,
  },
  backText: {
    fontSize: 24,
    color: "#333",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 48, // laisse de la place pour la flèche
    marginBottom: 16,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#000",
  },
});