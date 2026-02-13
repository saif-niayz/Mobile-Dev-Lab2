import React from "react";
import { SafeAreaView } from "react-native";
import ToDoForm from "../ToDoForm";
import ToDoList from "../ToDoList";

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <ToDoList />
      <ToDoForm />
    </SafeAreaView>
  );
}
