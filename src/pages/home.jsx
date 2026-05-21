import Header from "../components/header"
import Content from  "../components/content"
import { ScrollView, } from "react-native"
import { Stack, } from "expo-router";

export default function Home (){
     return(
     <ScrollView>
        <Stack.Screen options={{ headerShown: false }} />
        <Header/>
        <Content/>

     </ScrollView>
     )
}