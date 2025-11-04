import "react-native-reanimated";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";


export type TabMenuParamList = {
  Shop: undefined;
  Card: undefined;
};

function Shop (){
  return (
    <View style= {{flex:1, justifyContent : 'center', alignItems: 'center'}}>
      <Text>Shop</Text>
    </View>
  )
};

function Card (){
  return (
    <View style= {{flex:1, justifyContent : 'center', alignItems: 'center'}}>
      <Text>My card</Text>
    </View>
  )
};




export default function RootLayout() {
const Tab = createBottomTabNavigator <TabMenuParamList>();
   
 return (
     <NavigationContainer>
    <Tab.Navigator>
    <Tab.Screen name= 'Shop' component = {Shop }/>
    <Tab.Screen name= 'Card' component = {Card }/>
   </Tab.Navigator>
   </NavigationContainer>
  );
}