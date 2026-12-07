import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { YardNavigator } from './src/navigation/YardNavigator';
import { yardColors } from './src/theme/yardColors';
import { hydrateYardBook } from './src/yard/yardStore';

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    hydrateYardBook().finally(() => {
      if (live) {
        setOpen(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? (
          <YardNavigator />
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={yardColors.rose} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: yardColors.field,
  },
  boot: {
    flex: 1,
    backgroundColor: yardColors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
