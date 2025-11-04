import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CoursListScreen from "./screens/CoursListScreen";
import CoursDetailScreen from "./screens/CoursDetailScreen";
import WishList from "./screens/WishList";
import Profile from "./screens/Profile";

export type DrawerMenuParamList = {
  Cours: undefined;
  MyProfile: undefined;
};

const Drawer = createDrawerNavigator<DrawerMenuParamList>();
export default function DrawerNav() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Cours" component={TabNav} />
      <Drawer.Screen name="MyProfile" component={Profile} />
    </Drawer.Navigator>
  );
}

export type TabMenuParamList = {
  AllCourses: undefined;
  MyWishlist: undefined;
};

const Tab = createBottomTabNavigator<TabMenuParamList>();
function TabNav () {
  return (
    <Tab.Navigator screenOptions={{headerShown: false, }}>
      <Tab.Screen name="AllCourses" component={StackNav} />
      <Tab.Screen name="MyWishlist" component={WishList} />
    </Tab.Navigator>
  );
}




export type RootStackParamList = {
  CoursList: undefined;
  CoursDetail: { Id: string; title: string; description: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
function StackNav() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false, }}>
      <Stack.Screen name="CoursList" component={CoursListScreen} />
      <Stack.Screen name="CoursDetail" component={CoursDetailScreen} />
    </Stack.Navigator>
  );
}


