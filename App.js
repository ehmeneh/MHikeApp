import React, { useState } from "react";
import { View, StatusBar } from "react-native";
import { useEffect } from "react";
import { initDB } from "./src/db/database";

import HomeScreen from "./src/screens/HomeScreen";
import AddHikeScreen from "./src/screens/AddHikeScreen";
import ConfirmScreen from "./src/screens/ConfirmScreen";
import HikeDetailScreen from "./src/screens/HikeDetailScreen";
import EditHikeScreen from "./src/screens/EditHikeScreen";

const SCREENS = {
  Home: HomeScreen,
  AddHike: AddHikeScreen,
  ConfirmHike: ConfirmScreen,
  HikeDetail: HikeDetailScreen,
  EditHike: EditHikeScreen,
};

export default function App() {
  useEffect(() => {
    initDB(); 
  }, []);
  const [stack, setStack] = useState([{ name: "Home", params: {} }]);

  const navigation = {
    navigate: (name, params = {}) => {
      setStack((prev) => [...prev, { name, params }]);
    },
    goBack: () => {
      setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    },
    popToTop: () => {
      setStack((prev) => (prev.length > 1 ? [prev[0]] : prev));
    },
  };

  const current = stack[stack.length - 1];
  const ScreenComponent = SCREENS[current.name];

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ScreenComponent
        navigation={navigation}
        route={{ params: current.params }}
      />
    </View>
  );
}
