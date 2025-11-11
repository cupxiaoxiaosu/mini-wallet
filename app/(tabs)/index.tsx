import ChainSwitcher from '@/components/ChainSwitcher';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useWalletAdapter } from '@/hooks/useWalletAdapter';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Modal, RefreshControl, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function WalletHomeScreen() {
  const router = useRouter();
  const [showChainSwitcher, setShowChainSwitcher] = useState(false);
  
  const { 
    currentChain,
    walletInfo, 
    loading, 
    refreshWallet, 
    switchChain,
    getAdapter,
  } = useWalletAdapter('solana');

  // Solana 特有的空投功能
  const requestAirdrop = async (amount = 1) => {
    try {
      const adapter = getAdapter();
      if (adapter.getChainName() === 'solana' && adapter.requestAirdrop) {
        const signature = await adapter.requestAirdrop(amount);
        await refreshWallet();
        return signature;
      } else {
        throw new Error('此链不支持空投功能');
      }
    } catch (err) {
      console.error('Error requesting airdrop:', err);
      throw err;
    }
  };

  const handleAirdrop = async () => {
    try {
      Alert.alert(
        '请求空投',
        `确定要请求 1 ${getCurrentSymbol()} 空投吗？`,
        [
          { text: '取消', style: 'cancel' },
          {
            text: '确定',
            onPress: async () => {
              try {
                await requestAirdrop(1);
                Alert.alert('成功', '空投请求成功！');
              } catch (error) {
                Alert.alert('错误', error.message);
              }
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('错误', error.message);
    }
  };

  const handleSwitchChain = async (chain) => {
    try {
      await switchChain(chain);
      setShowChainSwitcher(false);
      Alert.alert('成功', `已切换到 ${getChainConfig(chain).name}`);
    } catch (error) {
      Alert.alert('错误', '切换链失败: ' + error.message);
    }
  };

  const getChainConfig = (chain) => {
    const { CHAIN_CONFIGS } = require('@/constants/wallet');
    return CHAIN_CONFIGS[chain] || {};
  };

  const getCurrentSymbol = () => {
    return getChainConfig(currentChain).symbol || 'SOL';
  };

  const getCurrentIcon = () => {
    return getChainConfig(currentChain).icon || '◎';
  };

  const formatAddress = (address) => {
    console.log('current address',address);
    if (!address) return '';
    return `${address.slice(0, 8)}...${address.slice(-8)}`;
  };


  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refreshWallet} />
      }
    >
      <ThemedView style={styles.content}>
        {/* 链切换按钮 */}
        <TouchableOpacity 
          style={styles.chainSelectorButton}
          onPress={() => setShowChainSwitcher(true)}
        >
          <ThemedText style={styles.chainIcon}>{getCurrentIcon()}</ThemedText>
          <ThemedText style={styles.chainName}>{getChainConfig(currentChain).name}</ThemedText>
          <ThemedText style={styles.chainArrow}>▼</ThemedText>
        </TouchableOpacity>

        {/* 钱包卡片 */}
        <View style={styles.walletCard}>
          <ThemedText type="title" style={styles.balanceLabel}>
            余额
          </ThemedText>
          <ThemedText style={styles.balance}>
            {walletInfo.balance.toFixed(4)} {getCurrentSymbol()}
          </ThemedText>
          <ThemedText style={styles.address}>
            {formatAddress(walletInfo.address)}
          </ThemedText>
        </View>

        {/* 功能按钮 */}
        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/receive')}
          >
            <ThemedText style={styles.actionIcon}>📥</ThemedText>
            <ThemedText style={styles.actionText}>接收</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/transfer')}
          >
            <ThemedText style={styles.actionIcon}>📤</ThemedText>
            <ThemedText style={styles.actionText}>转账</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/history')}
          >
            <ThemedText style={styles.actionIcon}>📜</ThemedText>
            <ThemedText style={styles.actionText}>历史</ThemedText>
          </TouchableOpacity>

          {currentChain === 'solana' && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleAirdrop}
            >
              <ThemedText style={styles.actionIcon}>💰</ThemedText>
              <ThemedText style={styles.actionText}>空投</ThemedText>
            </TouchableOpacity>
          )}
        </View>

        {/* DApp 浏览器入口 */}
        <TouchableOpacity
          style={styles.dappButton}
          onPress={() => router.push('/dapp-browser')}
        >
          <View style={styles.dappButtonContent}>
            <ThemedText style={styles.dappIcon}>🌐</ThemedText>
            <View style={styles.dappTextContainer}>
              <ThemedText style={styles.dappTitle}>DApp 浏览器</ThemedText>
              <ThemedText style={styles.dappSubtitle}>
                连接去中心化应用
              </ThemedText>
            </View>
            <ThemedText style={styles.dappArrow}>→</ThemedText>
          </View>
        </TouchableOpacity>

        {/* 钱包信息 */}
        <View style={styles.infoCard}>
          <ThemedText type="subtitle" style={styles.infoTitle}>
            钱包信息
          </ThemedText>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>网络：</ThemedText>
            <ThemedText style={styles.infoValue}>{getChainConfig(currentChain).name}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>节点：</ThemedText>
            <ThemedText style={styles.infoValue}>{getChainConfig(currentChain).rpcEndpoint}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>完整地址：</ThemedText>
            <ThemedText style={styles.infoValueSmall} numberOfLines={1}>
              {walletInfo.address}
            </ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* 链切换弹窗 */}
      <Modal
        visible={showChainSwitcher}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowChainSwitcher(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <ThemedText type="title">选择网络</ThemedText>
              <TouchableOpacity onPress={() => setShowChainSwitcher(false)}>
                <ThemedText style={styles.modalClose}>✕</ThemedText>
              </TouchableOpacity>
            </View>
            <ChainSwitcher 
              currentChain={currentChain}
              onSwitchChain={handleSwitchChain}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  chainSelectorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  chainIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  chainName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  chainArrow: {
    fontSize: 12,
    opacity: 0.5,
  },
  walletCard: {
    backgroundColor: '#6366f1',
    borderRadius: 20,
    padding: 30,
    marginBottom: 20,
    marginTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  balanceLabel: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.9,
    marginBottom: 10,
  },
  balance: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  address: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.8,
    fontFamily: 'monospace',
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  actionButton: {
    alignItems: 'center',
    padding: 15,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 5,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  dappButton: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  dappButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dappIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  dappTextContainer: {
    flex: 1,
  },
  dappTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  dappSubtitle: {
    fontSize: 13,
    opacity: 0.6,
  },
  dappArrow: {
    fontSize: 24,
    opacity: 0.3,
  },
  infoCard: {
    backgroundColor: '#f3f4f6',
    borderRadius: 15,
    padding: 20,
  },
  infoTitle: {
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    width: 80,
  },
  infoValue: {
    fontSize: 14,
    flex: 1,
  },
  infoValueSmall: {
    fontSize: 12,
    flex: 1,
    fontFamily: 'monospace',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalClose: {
    fontSize: 28,
    color: '#9ca3af',
  },
});
