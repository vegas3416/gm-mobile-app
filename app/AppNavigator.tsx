import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/DashboardScreen';
// import VehicleScreen from '../screens/VehicleScreen';
// import { SettingsScreen } from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      {/* <Stack.Screen name="Vehicle" component={VehicleScreen} /> */}
    </Stack.Navigator>
  );
};

export default AppNavigator;
