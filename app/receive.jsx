import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useWallet } from '@/hooks/useWallet';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';

export default function ReceiveScreen() {
  const { walletInfo } = useWallet();

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        {/* 提示信息 */}
        <View style={styles.tipCard}>
          <ThemedText style={styles.tipIcon}>💡</ThemedText>
          <ThemedText style={styles.tipText}>
            扫描二维码或复制地址来接收 SOL
          </ThemedText>
        </View>

        {/* 二维码 */}
        <View style={styles.qrContainer}>
          <View style={styles.qrWrapper}>
            {walletInfo.address && (
              <QRCode
                value={walletInfo.address}
                size={220}
                backgroundColor="white"
                color="black"
              />
            )}
          </View>
        </View>

        {/* 地址显示 */}
        <View style={styles.addressCard}>
          <ThemedText style={styles.addressLabel}>你的钱包地址</ThemedText>
          <View style={styles.addressBox}>
            <ThemedText style={styles.addressText} selectable>
              {walletInfo.address}
            </ThemedText>
          </View>
        </View>


        {/* 网络信息 */}
        <View style={styles.infoCard}>
          <ThemedText style={styles.infoTitle}>⚠️ 重要提示</ThemedText>
          <ThemedText style={styles.infoText}>
            • 仅接收 Solana 网络的 SOL 代币
          </ThemedText>
          <ThemedText style={styles.infoText}>
            • 当前连接到本地测试网络
          </ThemedText>
          <ThemedText style={styles.infoText}>
            • 确保发送方使用相同的网络
          </ThemedText>
          <ThemedText style={styles.infoText}>
            • 转账通常在几秒内完成
          </ThemedText>
        </View>

        {/* 余额显示 */}
        <View style={styles.balanceCard}>
          <ThemedText style={styles.balanceLabel}>当前余额</ThemedText>
          <ThemedText style={styles.balanceAmount}>
            {walletInfo.balance.toFixed(4)} SOL
          </ThemedText>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dbeafe',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  qrWrapper: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  addressCard: {
    backgroundColor: '#f3f4f6',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  addressBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
  },
  addressText: {
    fontSize: 12,
    fontFamily: 'monospace',
    textAlign: 'center',
    lineHeight: 18,
  },
  infoCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 5,
  },
  balanceCard: {
    backgroundColor: '#6366f1',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
    marginBottom: 5,
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
});

