import "react-native-reanimated";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PostListScreen from "./screens/PostListScreen";
import PostDetailScreen from "./screens/PostDetailScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, ScrollView, View, Text } from "react-native";



export type RootStackParamList = {
  List: undefined;
  Detail: { postId: string; title: string; content: string };
};

export type TabMenuParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function StackNav() {
  return (
    
   <Stack.Navigator>
    <Stack.Screen name= 'List' component = { PostListScreen} />
    <Stack.Screen name= 'Detail' component = { PostDetailScreen}/> 
   </Stack.Navigator>
   
  );
}

function HomeScreen (){
  return (   
     
    <StackNav />
  )
};

function Profile (){
  return (
 <View style={styles.container}>
      <Text style={styles.header}>Profil Informations</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Nom: </Text>
        <Text style={styles.value}>Aminé</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Nom d'utilisateur: </Text>
        <Text style={styles.value}>@ami2212</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Date de naissance: </Text>
        <Text style={styles.value}>22/12/1998</Text>
      </View>
      
    </View>
   
  )
};

function Settings (){
  return (
    <View style= {{flex:1, justifyContent : 'center', alignItems: 'center'}}>
      <Text>paramètres</Text>
    </View>
  )
};

export default function RootLayout() {
const Tab = createBottomTabNavigator <TabMenuParamList>();
   
 return (
     
    <Tab.Navigator screenOptions={{headerShown: false, }} >
    <Tab.Screen name= 'Home' component = {HomeScreen }/>
    <Tab.Screen name= 'Profile' component = {Profile }/>
    <Tab.Screen name= 'Settings' component = {Settings}/> 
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
 