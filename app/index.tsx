import { View } from "react-native";
import  Header  from "../app-example/components/header";
import Content from  "../app-example/components/content"

export default function Index() {
  return (
    <View style= {{ flex: 1, backgroundColor:"#FFF983"}} >

      <Header />
      <Content />
     
    </View>
  );
}
