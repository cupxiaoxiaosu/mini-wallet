import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Alert, Linking } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import ExportKeyModal from '@/components/ExportKeyModal';
import { useWallet } from '@/hooks/useWallet';
import { SOLANA_RPC_ENDPOINT } from '@/constants/wallet';
import WalletAdapterFactory from '@/services/adapters';

export default function SettingsScreen() {
  const { walletInfo, refreshWallet } = useWallet();
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportType, setExportType] = useState('privateKey');
  const [exportData, setExportData] = useState('');

  const handleRefresh = async () => {
    try {
      await refreshWallet();
      Alert.alert('成功', '钱包数据已刷新');
    } catch (error) {
      Alert.alert('错误', '刷新失败: ' + error.message);
    }
  };

  const openSolanaExplorer = () => {
    const url = `https://explorer.solana.com/address/${walletInfo.address}?cluster=custom&customUrl=${encodeURIComponent(SOLANA_RPC_ENDPOINT)}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('错误', '无法打开浏览器');
    });
  };

  const handleExportPrivateKey = () => {
    Alert.alert(
      '⚠️ 导出私钥',
      '私钥可以完全控制您的钱包，请确保安全保管。确定要导出吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定导出',
          style: 'destructive',
          onPress: async () => {
            try {
              const adapter = WalletAdapterFactory.getAdapter('solana');
              await adapter.initialize();
              const privateKey = adapter.exportPrivateKey();
              setExportType('privateKey');
              setExportData(privateKey);
              setShowExportModal(true);
            } catch (error) {
              Alert.alert('错误', error.message);
            }
          },
        },
      ]
    );
  };

  const handleExportPrivateKeyArray = () => {
    Alert.alert(
      '⚠️ 导出私钥数组',
      '确定要导出私钥数组吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定导出',
          style: 'destructive',
          onPress: async () => {
            try {
              const adapter = WalletAdapterFactory.getAdapter('solana');
              await adapter.initialize();
              const privateKeyArray = adapter.exportPrivateKeyArray();
              setExportType('privateKey');
              setExportData(JSON.stringify(privateKeyArray));
              setShowExportModal(true);
            } catch (error) {
              Alert.alert('错误', error.message);
            }
          },
        },
      ]
    );
  };

  const handleExportMnemonic = () => {
    Alert.alert(
      '提示',
      '此钱包是从私钥创建的，没有助记词。\n\n如需使用助记词，请创建新钱包时使用助记词生成。',
      [{ text: '知道了' }]
    );
  };

  const SettingItem = ({ title, value, onPress, showArrow = false }) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingContent}>
        <ThemedText style={styles.settingTitle}>{title}</ThemedText>
        <ThemedText style={styles.settingValue}>
          {value} {showArrow && '→'}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );

  const InfoCard = ({ icon, title, description }) => (
    <View style={styles.infoCard}>
      <ThemedText style={styles.infoIcon}>{icon}</ThemedText>
      <View style={styles.infoContent}>
        <ThemedText style={styles.infoTitle}>{title}</ThemedText>
        <ThemedText style={styles.infoDescription}>{description}</ThemedText>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.header}>
          设置
        </ThemedText>

        {/* 钱包信息卡片 */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>钱包信息</ThemedText>
          <View style={styles.card}>
            <SettingItem title="钱包地址" value={walletInfo.address.slice(0, 16) + '...'} />
            <SettingItem title="当前余额" value={`${walletInfo.balance.toFixed(4)} SOL`} />
            <SettingItem
              title="浏览器查看"
              value="打开"
              onPress={openSolanaExplorer}
              showArrow
            />
          </View>
        </View>

        {/* 网络配置 */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>网络配置</ThemedText>
          <View style={styles.card}>
            <SettingItem title="网络类型" value="本地测试网" />
            <SettingItem title="RPC 节点" value={SOLANA_RPC_ENDPOINT} />
            <SettingItem title="状态" value="已连接 ✓" />
          </View>
        </View>

        {/* 操作按钮 */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>操作</ThemedText>
          <TouchableOpacity style={styles.actionButton} onPress={handleRefresh}>
            <ThemedText style={styles.actionButtonText}>🔄 刷新钱包数据</ThemedText>
          </TouchableOpacity>
        </View>

        {/* 安全与备份 */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>🔐 安全与备份</ThemedText>
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={handleExportPrivateKey}
            >
              <View style={styles.settingContent}>
                <ThemedText style={styles.settingTitle}>导出私钥 (Base58)</ThemedText>
                <ThemedText style={styles.settingValue}>→</ThemedText>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={handleExportPrivateKeyArray}
            >
              <View style={styles.settingContent}>
                <ThemedText style={styles.settingTitle}>导出私钥 (数组)</ThemedText>
                <ThemedText style={styles.settingValue}>→</ThemedText>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={handleExportMnemonic}
            >
              <View style={styles.settingContent}>
                <ThemedText style={styles.settingTitle}>导出助记词</ThemedText>
                <ThemedText style={styles.settingValue}>→</ThemedText>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.warningCard}>
            <ThemedText style={styles.warningText}>
              ⚠️ 私钥和助记词是您钱包的唯一凭证，请妥善保管，切勿泄露！
            </ThemedText>
          </View>
        </View>

        {/* 功能介绍 */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>功能说明</ThemedText>
          <InfoCard
            icon="💰"
            title="钱包功能"
            description="支持查看余额、转账、接收 SOL，以及查看交易历史记录"
          />
          <InfoCard
            icon="🔗"
            title="本地节点"
            description="当前连接到本地 Solana 测试验证器 (localhost:8899)"
          />
          <InfoCard
            icon="🌐"
            title="多链支持"
            description="架构设计支持未来扩展到其他区块链网络"
          />
        </View>

        {/* 版本信息 */}
        <View style={styles.versionContainer}>
          <ThemedText style={styles.versionText}>Mini Wallet v1.0.0</ThemedText>
          <ThemedText style={styles.versionText}>Solana MVP Edition</ThemedText>
        </View>
      </ThemedView>

      {/* 导出密钥弹窗 */}
      <ExportKeyModal
        visible={showExportModal}
        type={exportType}
        data={exportData}
        onClose={() => setShowExportModal(false)}
      />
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
  header: {
    marginBottom: 20,
    marginTop: 40,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    opacity: 0.8,
  },
  card: {
    backgroundColor: '#f9fafb',
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  settingItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  settingContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  settingValue: {
    fontSize: 14,
    opacity: 0.7,
    maxWidth: '60%',
    textAlign: 'right',
  },
  actionButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  infoDescription: {
    fontSize: 13,
    opacity: 0.7,
    lineHeight: 18,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  versionText: {
    fontSize: 12,
    opacity: 0.5,
    marginBottom: 2,
  },
  warningCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  warningText: {
    fontSize: 12,
    color: '#78350f',
    lineHeight: 18,
  },
});
