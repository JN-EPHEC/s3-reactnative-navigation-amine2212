import React from "react";
import { StyleSheet, Pressable, FlatList, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../_layout";

type Props = NativeStackScreenProps<RootStackParamList, "CoursList">;

const POSTS = [
  {
    id: 'Intro to React Native',
    title: 'React Native is Awesome',
    description:
      'React Native lets you build mobile apps using only JavaScript. Learn once, write anywhere! This is a fake post used for the exercise.',
  },
  {
    id: 'Advanced JavaScript',
    title: '  JavaScript is Awesome and not that hard tbh',
    description:
      'React Native lets you build mobile apps using only JavaScript. Learn once, write anywhere! This is a fake post used for the exercise.',
  },
  {
    id: 'UI/UX for Developers',
    title: 'UI/UX for Developers',
    description:
      'React Native lets you build mobile apps using only JavaScript. Learn once, write anywhere! This is a fake post used for the exercise.',
  },
  
];


export default function CoursListScreen({ navigation }: Props) {
  function renderItem({ item }: { item: (typeof POSTS)[number] }) {
    return (<>
      <Pressable style ={styles.item}
       onPress={()=>{
        navigation.navigate('CoursDetail', { 
 Id: item.id,
 title:item.title,  
 description:item.description,
})

       }}
       >
    <Text>{item.id}</Text>
      </Pressable>
    </>);
  }

  return (
    <View style={styles.container} >
      <FlatList
      data={POSTS}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      />

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: "rgba(0,0,0,0.03)",
  },
  itemPressed: {
    opacity: 0.7,
  },
  header: {
    backgroundColor: "#4CAF50", 
    height: 70,                 
    justifyContent: "center",    
    alignItems: "center",        
    shadowColor: "#000",        
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,               
  },
  title: {
    color: "#fff",               
    fontSize: 20,                
    fontWeight: "bold",         
    textAlign: "center",         
    letterSpacing: 1,           
    textTransform: "uppercase",  
  },
  
});
