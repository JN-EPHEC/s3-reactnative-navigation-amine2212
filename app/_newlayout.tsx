import "react-native-reanimated";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ListScreen from "./screens/ListScreen";
import DetailScreen from "./screens/DetailScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, View, Text } from "react-native";



export type RootStackParamList = {
  List: undefined;
  Detail: { title: string };
};

export type TabMenuParamList = {
  Shop: undefined;
  Card: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function StackNav() {
  return (
    
   <Stack.Navigator>
    <Stack.Screen name= 'List' component = { ListScreen} />
    <Stack.Screen name= 'Detail' component = { DetailScreen}/> 
   </Stack.Navigator>
   
  );
}

function Shop (){
  return (   
     
    <StackNav />
  )
};

function Card (){
  return (
 <View style={styles.container}>
      <Text style={styles.header}>Profil Informations</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Produit: </Text>
        <Text style={styles.value}>Laptop</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Produit: </Text>
        <Text style={styles.value}>Mouse</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Produit: </Text>
        <Text style={styles.value}>Keyboard</Text>
      </View>
      
    </View>
   
  )
};


export default function RootLayout() {
const Tab = createBottomTabNavigator <TabMenuParamList>();
   
 return (
     
    <Tab.Navigator screenOptions={{headerShown: false, }} >
    <Tab.Screen name= 'Shop' component = {Shop }/>
    <Tab.Screen name= 'Card' component = {Card}/>
   </Tab.Navigator>
   
  );
}

const styles = StyleSheet.create({
 container: {
    flex: 1,
    padding: 16,             // espace depuis les bords
    backgroundColor: "#fff", // fond blanc
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#001f3f",       // bleu marine
    marginBottom: 16,
    textAlign: "left",       // aligné à gauche
  },
  row: {
    flexDirection: "row",
    marginBottom: 12,
  },
  label: {
    fontWeight: "bold",
    textDecorationLine: "underline",
    fontSize: 14,
    color: "#001f3f",       // bleu marine
  },
  value: {
    fontSize: 14,
    color: "#001f3f",       // bleu marine
  },
});
 