import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
  Clipboard,
} from 'react-native';
import { ThemedText } from './themed-text';

/**
 * 导出密钥弹窗组件
 * 
 * @param {boolean} visible - 是否显示
 * @param {string} type - 导出类型：'privateKey' | 'mnemonic'
 * @param {string} data - 要导出的数据
 * @param {function} onClose - 关闭回调
 */
export default function ExportKeyModal({ visible, type, data, onClose }) {
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);

  const getTitle = () => {
    switch (type) {
      case 'privateKey':
        return '导出私钥';
      case 'mnemonic':
        return '导出助记词';
      default:
        return '导出密钥';
    }
  };

  const getWarning = () => {
    return '⚠️ 请妥善保管，任何人获得此信息都可以完全控制您的钱包！';
  };

  const handleCopy = () => {
    Clipboard.setString(data);
    setCopied(true);
    Alert.alert('✅ 已复制', '密钥已复制到剪贴板');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClose = () => {
    setConfirmed(false);
    setCopied(false);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* 头部 */}
          <View style={styles.header}>
            <ThemedText style={styles.icon}>🔐</ThemedText>
            <ThemedText type="title" style={styles.title}>
              {getTitle()}
            </ThemedText>
          </View>

          {/* 内容区域 */}
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {!confirmed ? (
              // 警告确认页
              <View>
                <View style={styles.warningBox}>
                  <ThemedText style={styles.warningTitle}>
                    {getWarning()}
                  </ThemedText>
                  <View style={styles.warningList}>
                    <ThemedText style={styles.warningItem}>
                      ❌ 不要将私钥/助记词分享给任何人
                    </ThemedText>
                    <ThemedText style={styles.warningItem}>
                      ❌ 不要截图或拍照保存
                    </ThemedText>
                    <ThemedText style={styles.warningItem}>
                      ❌ 不要通过网络传输
                    </ThemedText>
                    <ThemedText style={styles.warningItem}>
                      ✅ 离线手写备份到安全的地方
                    </ThemedText>
                    <ThemedText style={styles.warningItem}>
                      ✅ 确保周围没有人偷看
                    </ThemedText>
                  </View>
                </View>

                <View style={styles.dangerBox}>
                  <ThemedText style={styles.dangerText}>
                    泄露私钥/助记词将导致资产被盗，且无法找回！
                  </ThemedText>
                </View>

                <TouchableOpacity
                  onPress={() => setConfirmed(true)}
                  style={styles.confirmButton}
                >
                  <ThemedText style={styles.confirmButtonText}>
                    我已了解风险，继续导出
                  </ThemedText>
                </TouchableOpacity>
              </View>
            ) : (
              // 显示密钥页
              <View>
                <View style={styles.keyBox}>
                  <ThemedText style={styles.keyLabel}>
                    {type === 'mnemonic' ? '助记词（12个单词）' : '私钥'}
                  </ThemedText>
                  <ScrollView style={styles.keyScroll} nestedScrollEnabled={true}>
                    <ThemedText style={styles.keyText} selectable>
                      {data}
                    </ThemedText>
                  </ScrollView>
                </View>

                <View style={styles.tipBox}>
                  <ThemedText style={styles.tipIcon}>💡</ThemedText>
                  <View style={styles.tipContent}>
                    <ThemedText style={styles.tipText}>
                      {type === 'mnemonic' 
                        ? '请按顺序手写记录这 12 个单词'
                        : '请完整复制保存此私钥'}
                    </ThemedText>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={handleCopy}
                  style={[styles.copyButton, copied && styles.copyButtonSuccess]}
                >
                  <ThemedText style={styles.copyButtonText}>
                    {copied ? '✓ 已复制' : '复制到剪贴板'}
                  </ThemedText>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>

          {/* 底部按钮 */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}
            >
              <ThemedText style={styles.closeButtonText}>
                {confirmed ? '完成' : '取消'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
  },
  header: {
    padding: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center',
  },
  icon: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  content: {
    maxHeight: 500,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  warningBox: {
    backgroundColor: '#fef2f2',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#fecaca',
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#991b1b',
    marginBottom: 16,
    textAlign: 'center',
  },
  warningList: {
    gap: 10,
  },
  warningItem: {
    fontSize: 14,
    lineHeight: 20,
    color: '#7f1d1d',
  },
  dangerBox: {
    backgroundColor: '#7f1d1d',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  dangerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 20,
  },
  confirmButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  keyBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  keyLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 12,
    textAlign: 'center',
  },
  keyScroll: {
    maxHeight: 200,
  },
  keyText: {
    fontSize: 15,
    lineHeight: 26,
    fontFamily: 'monospace',
    color: '#1f2937',
    textAlign: 'center',
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  tipContent: {
    flex: 1,
  },
  tipText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#1e40af',
  },
  copyButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  copyButtonSuccess: {
    backgroundColor: '#10b981',
  },
  copyButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  closeButton: {
    backgroundColor: '#f3f4f6',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
});

