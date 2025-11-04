import React from "react";
import { StyleSheet, ScrollView, View, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../_layout";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

export default function DetailScreen({ route }: Props) {
  const { title, content } = route.params;

  return (
    <View style={styles.container}>
     <Text style= {styles.title} >{JSON.stringify(title)}</Text>
     <Text style= {styles.content}>{JSON.stringify(content)}</Text>     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,          
  },
  content: {
    fontSize: 16,         
    lineHeight: 24,
    color: "#000",       
  },
  title: {
    textAlign: "center",  
    textDecorationLine: "underline", 
    fontWeight: "bold",   
    fontSize: 24,         
    marginVertical: 16,   
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",        
  },
});