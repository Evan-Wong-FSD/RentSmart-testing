import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function GooglePlayStoreWebPage() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, }}>
        <StatusBar />
        <WebView
          source={{
            uri: 'https://play.google.com/store/apps/details?id=hk.com.rentsmart'
          }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}