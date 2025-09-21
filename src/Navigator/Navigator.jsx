import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from '../Navigator/BottomTabs';
import AddressScreen from '../screens/AddressScreen';
import AddAddressScreen from '../screens/AddAddressScreen';
import ConfirmationsScreen from '../screens/ConfirmationsScreen';
import Login from '../screens/Auth/Login';
import Register from '../screens/Auth/Register';


const Stack = createNativeStackNavigator();

const Navigator = () => {
 return (
  <NavigationContainer>
    <Stack.Navigator>           
      <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
      {/**** here you will find the mean page - TabsHome */}
      <Stack.Screen name="Tabs" component={BottomTabs} options={{ headerShown: false }} />
      <Stack.Screen name="Add-address" component={AddAddressScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Address" component={AddressScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Confirmation" component={ConfirmationsScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
 </NavigationContainer>
    )
}

export default Navigator