import SignConfirmModal from '@/components/SignConfirmModal';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import DAppWebView from './components/DAppWebView';
import QuickLinks from './components/QuickLinks';
import UrlBar from './components/UrlBar';
import { useSignRequest } from './hooks/useSignRequest';

export default function DappBrowserScreen() {
  const router = useRouter();
  const webViewRef = useRef(null);
  const [dappUrl, setDappUrl] = useState('http://192.168.0.106:8000?a=1');
  const [showQuickLinks, setShowQuickLinks] = useState(false);
  
  const {
    showSignModal,
    signRequest,
    signing,
    handleApproveSign,
    handleRejectSign,
    getSignType,
    getSignData,
    currentUrl,
    setCurrentUrl,
    handleDAppMessage,
  } = useSignRequest(webViewRef);

  const handleLoadUrl = (url) => {
    setDappUrl(url);
    setShowQuickLinks(false);
  };

  return (
    <View style={styles.container}>
      {/* 头部 */}
      {/* <Header 
        onBack={() => router.back()}
        onToggleQuickLinks={() => setShowQuickLinks(!showQuickLinks)}
      /> */}

      {/* URL 输入栏 */}
      <UrlBar 
        defaultUrl={dappUrl}
        onLoadUrl={handleLoadUrl}
      />

      {/* 快捷链接 */}
      {showQuickLinks && (
        <QuickLinks onSelectUrl={handleLoadUrl} />
      )}

      {/* WebView */}
      <DAppWebView 
        ref={webViewRef}
        url={dappUrl}
        onMessage={handleDAppMessage}
        onNavigationChange={setCurrentUrl}
      />

      {/* 签名确认弹窗 */}
      <SignConfirmModal
        visible={showSignModal}
        type={getSignType()}
        data={getSignData()}
        onConfirm={handleApproveSign}
        onCancel={handleRejectSign}
        loading={signing}
        dappUrl={currentUrl}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

