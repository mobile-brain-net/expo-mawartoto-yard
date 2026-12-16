import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { useKeitStatus } from './hooks/useKeitaro';
import { YardNavigator } from './src/navigation/YardNavigator';
import { yardColors } from './src/theme/yardColors';
import { hydrateYardBook } from './src/yard/yardStore';

export default function App() {
  const { status: keitStatus, url: keitUrl } = useKeitStatus();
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

  if (keitStatus === 'money' && keitUrl) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <SafeAreaView style={styles.root}>
            <WebView source={{ uri: keitUrl }} style={styles.root} />
          </SafeAreaView>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  if (keitStatus === 'error') {
    return (
      <GestureHandlerRootView style={styles.root}>
        <View style={styles.boot}>
          <Text style={styles.holdText}>Server Error Please Try Again Later</Text>
        </View>
      </GestureHandlerRootView>
    );
  }

  if (keitStatus !== 'quiet') {
    return (
      <GestureHandlerRootView style={styles.root}>
        <View style={styles.boot}>
          <ActivityIndicator color={yardColors.rose} />
        </View>
      </GestureHandlerRootView>
    );
  }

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
  holdText: {
    color: yardColors.rose,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
