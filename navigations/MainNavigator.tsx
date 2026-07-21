import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import LoginScreen from "../screens/LoginScreen";
import RegistroScreen from "../screens/RegistroScreen";
import GuardarScreen from "../screens/GuardarScreen";
import LeerScreen from "../screens/LeerScreen";
import { NavigationContainer } from "@react-navigation/native";

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator()


function MyStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Registro" component={RegistroScreen} />
            <Stack.Screen name="Tab" component={MyTabs} />
        </Stack.Navigator>
    )
}

function MyTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Guardar" component={GuardarScreen} />
            <Tab.Screen name="Leer" component={LeerScreen} />
        </Tab.Navigator>
    )
}

export function Navegador(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}