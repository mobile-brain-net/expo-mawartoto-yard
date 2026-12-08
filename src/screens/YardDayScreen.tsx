import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { yardColors } from '../theme/yardColors';
import { renderYardDayPage, useYardRow } from '../yard';

export function YardDayScreen() {
  const { rows, todayKey, yesterdayKey, standingStems } = useYardRow();
  const html = renderYardDayPage({ rows, todayKey, yesterdayKey, standingStems });

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: yardColors.field,
  },
});
