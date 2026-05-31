
import {Image , ScrollView,View , Text, Pressable } from "react-native"

import MenuData from "../src/components/menuData"
import { Stack, } from "expo-router";



export default function Menu (){
      
     
    
    return(
        <ScrollView style={{backgroundColor:"#FFF983",}}>

            <Stack.Screen 
        options={{
          headerShown: true,title: "Le Petit Souk Menu",headerStyle: {backgroundColor: "#FF8400",},
        }} 
      />
        <View style={{alignItems:"center" ,}}>

          <View style={{ margin:50,}}>
           <Text style={{ fontSize:27,fontWeight:"bold", color:"#000000" }} >Welcome to<Text style={{fontSize:27,fontWeight:"bold",color:"#fd0101"}}> Le Petit Souk </Text> </Text>
           </View>

           <Text style={{ fontSize:20,width:250,textAlign:"center", marginLeft:25,letterSpacing:2,marginBottom:50,}}>Traditional Moroccan flavors crafted with passion</Text>

               <View style={{ gap:50, marginBottom:50,}}>
                 
                {MenuData.map((data)=>(<View key={data.id}>
                <Image style={{width:300, height:300,borderTopRightRadius:30, borderTopLeftRadius:30,}} source={data.img}/>

                <View style={{gap:10, backgroundColor:"#ffd000",alignItems:"center", padding:20,borderBottomRightRadius:30, borderBottomLeftRadius:30 }}>

                <Text style={{fontWeight:"bold" }}>{data.name}</Text> 
                <Text style={{fontWeight:"bold",}}>{data.type}</Text> 
                <Pressable style={{fontSize:25, fontWeight:"bold", color:"#056e0a",}}>{data.price} </Pressable>

                </View>

               </View>))}
          </View>
        </View>
        </ScrollView>
    )
}