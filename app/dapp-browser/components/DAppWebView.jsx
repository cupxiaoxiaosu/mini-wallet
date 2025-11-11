import React, { useState, useEffect, forwardRef } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { ThemedText } from '@/components/themed-text';
import WalletAdapterFactory from '@/services/adapters';

const DAppWebView = forwardRef(({ url, onMessage, onNavigationChange }, ref) => {
  const [loading, setLoading] = useState(true);
  const [injectedScript, setInjectedScript] = useState('');
  const [autoConnected, setAutoConnected] = useState(false);

  // 加载注入脚本
  useEffect(() => {
    try {
      const adapter = WalletAdapterFactory.getAdapter('solana');
      const script = adapter.getInjectedScript();
      setInjectedScript(script);
    } catch (error) {
      console.error('Error loading injected script:', error);
    }
  }, []);

  // URL 变化时重置自动连接状态
  useEffect(() => {
    setAutoConnected(false);
  }, [url]);

  const handleWebViewLoad = () => {
    setLoading(false);
    
    // 自动连接钱包
    if (!autoConnected) {
      setTimeout(() => {
        const connectScript = `
          (function() {
            if (window.solana && !window.solana.isConnected) {
              console.log('Auto-connecting wallet...');
              window.solana.connect()
                .then(result => console.log('Auto-connect success:', result.publicKey))
                .catch(error => console.error('Auto-connect failed:', error));
            }
          })();
          true;
        `;
        ref?.current?.injectJavaScript(connectScript);
        setAutoConnected(true);
      }, 1000);
    }
  };

  if (!injectedScript) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6366f1" />
        <ThemedText style={styles.loadingText}>加载钱包脚本...</ThemedText>
      </View>
    );
  }

  return (
    <WebView
      ref={ref}
      source={{ uri: url }}
      style={styles.webview}
      onMessage={onMessage}
      injectedJavaScript={injectedScript}
      onLoadStart={() => setLoading(true)}
      onLoadEnd={handleWebViewLoad}
      onNavigationStateChange={(navState) => onNavigationChange(navState.url)}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
      renderLoading={() => (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6366f1" />
          <ThemedText style={styles.loadingText}>加载 DApp...</ThemedText>
        </View>
      )}
    />
  );
});

DAppWebView.displayName = 'DAppWebView';

export default DAppWebView;

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
});
