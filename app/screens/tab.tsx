import "react-native-reanimated";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";


export type TabMenuParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
};

function HomeScreen (){
  return (
    <View style= {{flex:1, justifyContent : 'center', alignItems: 'center'}}>
      <Text>Home!</Text>
    </View>
  )
};

function Profile (){
  return (
    <View style= {{flex:1, justifyContent : 'center', alignItems: 'center'}}>
      <Text>Home!</Text>
    </View>
  )
};


function Settings (){
  return (
    <View style= {{flex:1, justifyContent : 'center', alignItems: 'center'}}>
      <Text>Home!</Text>
    </View>
  )
};

export default function RootLayout() {
const Tab = createBottomTabNavigator <TabMenuParamList>();
   
 return (
     <NavigationContainer>
    <Tab.Navigator>
    <Tab.Screen name= 'Home' component = {HomeScreen }/>
    <Tab.Screen name= 'Profile' component = {Profile }/>
    <Tab.Screen name= 'Settings' component = {Settings}/> 
   </Tab.Navigator>
   </NavigationContainer>
  );
}