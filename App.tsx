import { StatusBar } from 'expo-status-bar';
import * as eva from '@eva-design/eva';
import { ApplicationProvider } from '@ui-kitten/components';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from "@react-navigation/native";
import Login from 'pages/Login'
import GooglePlayStoreWebPage from 'pages/Webpage'
export default function App(props) {
  const Stack = createNativeStackNavigator();

  return (
    <ApplicationProvider  {...eva} theme={eva.light}>
      <StatusBar />

      <NavigationContainer>
        <Stack.Navigator id={undefined} screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login">
            {(props) => (
              <Login navigation={props.navigation} />
            )}
          </Stack.Screen>
          <Stack.Screen
            name="webpage" component={GooglePlayStoreWebPage}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ApplicationProvider>
  );
}
