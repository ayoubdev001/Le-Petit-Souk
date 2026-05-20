import { View, Image, Text, TouchableOpacity } from "react-native";

export default function Content(){
    return(
        <View style={{alignItems:"center", marginVertical:50,}}>
            <Image style={{ width:200, height:200}} source={require("../images/icon.png")}/>

            <Text style={{fontStyle:"italic", fontSize:20,width:250,textAlign:"center",letterSpacing:3,}}
            >Traditional Moroccan flavors crafted with passion</Text>

            <TouchableOpacity style={{margin:50,backgroundColor:"#FF8400",padding:25, borderRadius:30}}
             onPress={()=> {}}><Text style={{fontSize:30}}>Le Petit Souk </Text></TouchableOpacity>

        </View>
    )
}