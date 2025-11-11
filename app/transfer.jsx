import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useWallet } from '@/hooks/useWallet';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function TransferScreen() {
  const router = useRouter();
  const { walletInfo, transfer, loading } = useWallet();
  const [toAddress, setToAddress] = useState('2uvwaDGXrqL6cSu8UatJc3pgjadh7mF4mjucBN6vnzxm');
  const [amount, setAmount] = useState(100);
  const [sending, setSending] = useState(false);

  const handleTransfer = async () => {
    if (!toAddress.trim()) {
      Alert.alert('错误', '请输入接收地址');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      Alert.alert('错误', '请输入有效的转账金额');
      return;
    }

    if (amountNum > walletInfo.balance) {
      Alert.alert('错误', '余额不足');
      return;
    }

    Alert.alert(
      '确认转账',
      `确定要转账 ${amountNum} SOL 到\n${toAddress.slice(0, 12)}...${toAddress.slice(-12)} 吗？`,
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          onPress: async () => {
            try {
              setSending(true);
              const signature = await transfer(toAddress, amountNum);
              Alert.alert(
                '转账成功',
                `交易签名:\n${signature.slice(0, 16)}...`,
                [
                  {
                    text: '确定',
                    onPress: () => router.back(),
                  },
                ]
              );
              setToAddress('');
              setAmount('');
            } catch (error) {
              Alert.alert('转账失败', error.message);
            } finally {
              setSending(false);
            }
          },
        },
      ]
    );
  };

  const setMaxAmount = () => {
    // 预留一些 SOL 作为手续费
    const maxAmount = Math.max(0, walletInfo.balance - 0.001);
    setAmount(maxAmount.toString());
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        {/* 余额显示 */}
        <View style={styles.balanceCard}>
          <ThemedText style={styles.balanceLabel}>可用余额</ThemedText>
          <ThemedText style={styles.balanceAmount}>
            {walletInfo.balance.toFixed(4)} SOL
          </ThemedText>
        </View>

        {/* 接收地址输入 */}
        <View style={styles.inputGroup}>
          <ThemedText style={styles.label}>接收地址</ThemedText>
          <TextInput
            style={styles.input}
            value={toAddress}
            onChangeText={setToAddress}
            placeholder="输入 Solana 地址"
            placeholderTextColor="#999"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* 金额输入 */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <ThemedText style={styles.label}>转账金额 (SOL)</ThemedText>
            <TouchableOpacity onPress={setMaxAmount}>
              <ThemedText style={styles.maxButton}>最大</ThemedText>
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            placeholderTextColor="#999"
            keyboardType="decimal-pad"
          />
        </View>

        {/* 预估手续费 */}
        <View style={styles.feeCard}>
          <View style={styles.feeRow}>
            <ThemedText style={styles.feeLabel}>预估手续费</ThemedText>
            <ThemedText style={styles.feeAmount}>~0.000005 SOL</ThemedText>
          </View>
        </View>

        {/* 转账按钮 */}
        <TouchableOpacity
          style={[
            styles.transferButton,
            (sending || loading) && styles.transferButtonDisabled,
          ]}
          onPress={handleTransfer}
          disabled={sending || loading}
        >
          {sending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.transferButtonText}>
              {loading ? '加载中...' : '确认转账'}
            </ThemedText>
          )}
        </TouchableOpacity>

        {/* 安全提示 */}
        <View style={styles.warningCard}>
          <ThemedText style={styles.warningTitle}>⚠️ 安全提示</ThemedText>
          <ThemedText style={styles.warningText}>
            • 请仔细核对接收地址，转账后无法撤销
          </ThemedText>
          <ThemedText style={styles.warningText}>
            • 确保接收地址为有效的 Solana 地址
          </ThemedText>
          <ThemedText style={styles.warningText}>
            • 转账时会扣除少量网络手续费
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
  balanceCard: {
    backgroundColor: '#f3f4f6',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 5,
  },
  balanceAmount: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  maxButton: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  feeCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  feeLabel: {
    fontSize: 14,
  },
  feeAmount: {
    fontSize: 14,
    fontWeight: '600',
  },
  transferButton: {
    backgroundColor: '#6366f1',
    borderRadius: 15,
    padding: 18,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  transferButtonDisabled: {
    opacity: 0.5,
  },
  transferButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  warningCard: {
    backgroundColor: '#fef2f2',
    borderRadius: 10,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  warningText: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.8,
  },
});

