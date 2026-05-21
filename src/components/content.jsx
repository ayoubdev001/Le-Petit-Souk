import { View, Image, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Content(){
    const router = useRouter();
    return(
        <View style={{alignItems:"center", marginVertical:50,}}>
            <Image style={{ width:200, height:200}} source={require("../images/icon.png")}/>

            <Text style={{fontStyle:"italic", fontSize:20,width:250,textAlign:"center",letterSpacing:3,}}
            >Traditional Moroccan flavors crafted with passion</Text>

            <Pressable style={{margin:50,backgroundColor:"#FF8400",padding:25, borderRadius:30}}
             onPress={()=> router.push('/menu')}><Text style={{fontSize:30}}>Show menu </Text></Pressable>

        </View>
    )
}