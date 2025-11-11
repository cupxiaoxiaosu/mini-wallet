import { useState } from 'react';
import { Alert } from 'react-native';
import { getWalletConnectService } from '@/services/WalletConnectService';

export function useSignRequest(webViewRef) {
  const [showSignModal, setShowSignModal] = useState(false);
  const [signRequest, setSignRequest] = useState(null);
  const [signing, setSigning] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');
  const walletConnectService = getWalletConnectService();

  /**
   * 发送消息到 WebView
   */
  const sendMessageToWebView = (message) => {
    try {
      if (!webViewRef.current) {
        console.warn('WebView ref not available');
        return;
      }

      const simpleMessage = {
        id: message.id,
        result: message.result || null,
        error: message.error || null,
      };
      
      const messageStr = JSON.stringify(simpleMessage);
      
      const script = `
        (function() {
          try {
            var msg = ${messageStr};
            console.log('Received from wallet:', msg);
            window.postMessage(msg, '*');
          } catch (e) {
            console.error('Failed to post message:', e);
          }
        })();
        true;
      `;
      
      console.log('Sending to WebView:', simpleMessage);
      webViewRef.current.injectJavaScript(script);
    } catch (error) {
      console.error('Error sending message to WebView:', error);
    }
  };

  /**
   * 处理来自 DApp 的消息
   */
  const handleDAppMessage = async (event) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      console.log('Received message from DApp:', message);

      const { id, method, params } = message;

      // 需要用户确认的操作
      if (['signMessage', 'signTransaction', 'signAndSendTransaction'].includes(method)) {
        setSignRequest({ id, method, params });
        setShowSignModal(true);
        return;
      }

      // 自动处理的操作（如 connect, disconnect）
      try {
        const result = await walletConnectService.handleRequest(
          method,
          params,
          currentUrl
        );

        sendMessageToWebView({
          id,
          result,
          error: null,
        });
      } catch (error) {
        sendMessageToWebView({
          id,
          result: null,
          error: error.message,
        });
      }
    } catch (error) {
      console.error('Error handling message:', error);
    }
  };

  /**
   * 确认签名
   */
  const handleApproveSign = async () => {
    if (!signRequest) return;

    const requestId = signRequest.id;

    try {
      setSigning(true);
      const { id, method, params } = signRequest;
      
      console.log('Processing sign request:', { id, method, params });
      
      const result = await walletConnectService.handleRequest(
        method,
        params,
        currentUrl
      );

      console.log('Sign request success:', result);

      setShowSignModal(false);
      setSignRequest(null);
      setSigning(false);

      setTimeout(() => {
        sendMessageToWebView({
          id,
          result,
          error: null,
        });
        console.log('✅ 签名成功');
      }, 100);

    } catch (error) {
      console.error('Sign request error:', error);

      setShowSignModal(false);
      setSignRequest(null);
      setSigning(false);

      setTimeout(() => {
        sendMessageToWebView({
          id: requestId,
          result: null,
          error: error.message || 'Unknown error',
        });
        Alert.alert('❌ 签名失败', error.message);
      }, 100);
    }
  };

  /**
   * 拒绝签名
   */
  const handleRejectSign = () => {
    const requestId = signRequest?.id;
    
    setShowSignModal(false);
    setSignRequest(null);
    setSigning(false);

    if (requestId) {
      setTimeout(() => {
        sendMessageToWebView({
          id: requestId,
          result: null,
          error: 'User rejected the request',
        });
        console.log('❌ 用户取消签名');
      }, 100);
    }
  };

  /**
   * 获取签名类型
   */
  const getSignType = () => {
    if (!signRequest) return 'message';
    
    const { method } = signRequest;
    if (method === 'signMessage') return 'message';
    if (method === 'signTransaction') return 'transaction';
    if (method === 'signAndSendTransaction') return 'sendTransaction';
    
    return 'message';
  };

  /**
   * 获取签名数据
   */
  const getSignData = () => {
    if (!signRequest) return {};

    const { method, params } = signRequest;

    if (method === 'signMessage') {
      return {
        message: params.message,
      };
    }

    if (method === 'signTransaction' || method === 'signAndSendTransaction') {
      return {
        type: method,
        instructions: ['Transfer SOL'],
        fee: '0.000005',
      };
    }

    return {};
  };

  return {
    showSignModal,
    signRequest,
    signing,
    currentUrl,
    setCurrentUrl,
    handleDAppMessage,
    handleApproveSign,
    handleRejectSign,
    getSignType,
    getSignData,
  };
}

