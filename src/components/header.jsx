import { View, Text } from "react-native";


export default function Header(){
    return(
        <View style={{alignItems:"center", paddingVertical:70, backgroundColor:"#FF8400",borderBottomLeftRadius:30,borderBottomRightRadius:30,}}>
            <Text style={{fontSize:50, fontFamily:"serif"}}> Le Petit Souk </Text>
        </View>
    )
}