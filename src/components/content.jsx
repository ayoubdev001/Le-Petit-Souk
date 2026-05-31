import { View, Image, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Content(props){
    const router = useRouter();
    return(
        <View style={{shadowColor:"#"}}>
        <View style={{alignItems:"center", marginHorizontal:30,borderRadius:30, marginVertical:50, backgroundColor:"#ffd00056", }}>
            <Image style={{ width:200, height:200}} source={require("../images/icon.png")}/>

            <Text style={{fontStyle:"italic", fontSize:20,width:250,textAlign:"center",letterSpacing:3,}}
            >Traditional Moroccan flavors crafted with passion</Text>

            <Pressable style={{margin:50,backgroundColor:"#FF8400",padding:25, borderRadius:30}}
             onPress={()=> router.push('/menu')}><Text style={{fontSize:30}}>Show menu </Text></Pressable>

        </View>
        </View>
    )
}