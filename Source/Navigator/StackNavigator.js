import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../Screens/Login/Login'
import SplashScreen from '../Screens/Login/Splash'
import DashBoard from '../Screens/DashBoard/DashBoard';
import Passenger_CheckIn from '../Screens/DashBoard/Passenger_CheckIn';
import Scan_Qr_Screen from '../Screens/DashBoard/Scan_Qr_Screen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ animation: 'fade', }} />
        <Stack.Screen name="Home" component={DashBoard} options={{ animation: 'scale_from_center' }} />
        <Stack.Screen name='CheckinScreen' component={Passenger_CheckIn} options={{ animation: 'scale_from_center' }} />
        <Stack.Screen name='Scan_Qr_Screen' component={Scan_Qr_Screen} options={{ animation: 'scale_from_center' }} />



      </Stack.Navigator>
    </NavigationContainer>
  );
}



