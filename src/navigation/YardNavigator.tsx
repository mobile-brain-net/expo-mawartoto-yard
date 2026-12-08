import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { YardBedScreen } from '../screens/YardBedScreen';
import { YardDayScreen } from '../screens/YardDayScreen';
import { YardLogScreen } from '../screens/YardLogScreen';
import { yardColors } from '../theme/yardColors';

export type YardStackParamList = {
  YardBed: undefined;
  YardLog: undefined;
  YardDay: undefined;
};

const Stack = createNativeStackNavigator<YardStackParamList>();

const yardTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: yardColors.field,
    card: yardColors.field,
    primary: yardColors.leaf,
    text: yardColors.letter,
    border: yardColors.rose,
    notification: yardColors.rose,
  },
};

export function YardNavigator() {
  return (
    <NavigationContainer theme={yardTheme}>
      <Stack.Navigator
        initialRouteName="YardBed"
        screenOptions={{
          headerStyle: { backgroundColor: yardColors.field },
          headerTintColor: yardColors.letter,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: yardColors.field },
        }}
      >
        <Stack.Screen name="YardBed" component={YardBedScreen} options={{ title: 'Mawartoto yard book' }} />
        <Stack.Screen name="YardLog" component={YardLogScreen} options={{ title: 'Yard log' }} />
        <Stack.Screen name="YardDay" component={YardDayScreen} options={{ title: 'The day' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
