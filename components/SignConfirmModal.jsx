import React from 'react';
import {
  Modal,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

/**
 * 签名确认弹窗组件
 * 
 * @param {boolean} visible - 是否显示弹窗
 * @param {string} type - 签名类型：'message' | 'transaction'
 * @param {object} data - 签名数据
 * @param {function} onConfirm - 确认回调
 * @param {function} onCancel - 取消回调
 * @param {boolean} loading - 是否正在处理
 * @param {string} dappUrl - DApp 来源 URL（可选）
 */
export default function SignConfirmModal({
  visible,
  type = 'message',
  data = {},
  onConfirm,
  onCancel,
  loading = false,
  dappUrl = '',
}) {
  const getTitle = () => {
    switch (type) {
      case 'message':
        return '签名消息';
      case 'transaction':
        return '签名交易';
      case 'sendTransaction':
        return '签名并发送交易';
      default:
        return '签名请求';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'message':
        return '✍️';
      case 'transaction':
      case 'sendTransaction':
        return '📝';
      default:
        return '🔐';
    }
  };

  const getWarningText = () => {
    if (type === 'sendTransaction') {
      return '签名后交易将立即发送到区块链，此操作不可撤销';
    }
    return '请仔细核对信息，确认后将使用您的私钥进行签名';
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* 头部 */}
          <View style={styles.header}>
            <ThemedText style={styles.icon}>{getIcon()}</ThemedText>
            <ThemedText type="title" style={styles.title}>
              {getTitle()}
            </ThemedText>
            {dappUrl && (
              <View style={styles.dappBadge}>
                <ThemedText style={styles.dappText}>
                  来自: {new URL(dappUrl).hostname}
                </ThemedText>
              </View>
            )}
          </View>

          {/* 内容区域 */}
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {type === 'message' && (
              <View style={styles.section}>
                <ThemedText style={styles.label}>消息内容</ThemedText>
                <View style={styles.messageBox}>
                  <ScrollView style={styles.messageScroll} nestedScrollEnabled={true}>
                    <ThemedText style={styles.messageText} selectable>
                      {data.message || '(空消息)'}
                    </ThemedText>
                  </ScrollView>
                </View>
              </View>
            )}

            {(type === 'transaction' || type === 'sendTransaction') && (
              <>
                <View style={styles.section}>
                  <ThemedText style={styles.label}>交易详情</ThemedText>
                  <View style={styles.infoBox}>
                    {data.from && (
                      <View style={styles.infoRow}>
                        <ThemedText style={styles.infoLabel}>发送方</ThemedText>
                        <ThemedText style={styles.infoValue} numberOfLines={1}>
                          {data.from}
                        </ThemedText>
                      </View>
                    )}
                    {data.to && (
                      <View style={styles.infoRow}>
                        <ThemedText style={styles.infoLabel}>接收方</ThemedText>
                        <ThemedText style={styles.infoValue} numberOfLines={1}>
                          {data.to}
                        </ThemedText>
                      </View>
                    )}
                    {data.amount && (
                      <View style={styles.infoRow}>
                        <ThemedText style={styles.infoLabel}>金额</ThemedText>
                        <ThemedText style={styles.infoValue}>
                          {data.amount} SOL
                        </ThemedText>
                      </View>
                    )}
                    {data.fee && (
                      <View style={styles.infoRow}>
                        <ThemedText style={styles.infoLabel}>预估手续费</ThemedText>
                        <ThemedText style={styles.infoValue}>
                          ~{data.fee} SOL
                        </ThemedText>
                      </View>
                    )}
                  </View>
                </View>

                {data.instructions && data.instructions.length > 0 && (
                  <View style={styles.section}>
                    <ThemedText style={styles.label}>
                      交易指令 ({data.instructions.length})
                    </ThemedText>
                    <View style={styles.instructionsBox}>
                      {data.instructions.map((instruction, index) => (
                        <View key={index} style={styles.instructionItem}>
                          <ThemedText style={styles.instructionText}>
                            {index + 1}. {instruction}
                          </ThemedText>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </>
            )}

            {/* 警告提示 */}
            <View style={styles.warningBox}>
              <ThemedText style={styles.warningIcon}>⚠️</ThemedText>
              <ThemedText style={styles.warningText}>
                {getWarningText()}
              </ThemedText>
            </View>

            {/* 安全提示 */}
            <View style={styles.tipsBox}>
              <ThemedText style={styles.tipsTitle}>安全提示</ThemedText>
              <ThemedText style={styles.tipItem}>
                • 仔细检查所有信息是否正确
              </ThemedText>
              <ThemedText style={styles.tipItem}>
                • 确保您信任此 DApp
              </ThemedText>
              <ThemedText style={styles.tipItem}>
                • 签名操作无法撤销
              </ThemedText>
              {type === 'sendTransaction' && (
                <ThemedText style={styles.tipItem}>
                  • 交易将立即广播到区块链
                </ThemedText>
              )}
            </View>
          </ScrollView>

          {/* 底部按钮 */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onCancel}
              disabled={loading}
            >
              <ThemedText style={styles.cancelButtonText}>
                取消
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.confirmButton,
                loading && styles.buttonDisabled,
              ]}
              onPress={onConfirm}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText style={styles.confirmButtonText}>
                  {type === 'sendTransaction' ? '签名并发送' : '确认签名'}
                </ThemedText>
              )}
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
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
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
    marginBottom: 8,
  },
  dappBadge: {
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 8,
  },
  dappText: {
    fontSize: 12,
    color: '#666',
  },
  content: {
    maxHeight: 400,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  messageBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    maxHeight: 200,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  messageScroll: {
    maxHeight: 180,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: 'monospace',
    color: '#1f2937',
  },
  infoBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    width: 90,
  },
  infoValue: {
    fontSize: 14,
    flex: 1,
    textAlign: 'right',
    fontFamily: 'monospace',
    color: '#1f2937',
  },
  instructionsBox: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  instructionItem: {
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#78350f',
  },
  warningBox: {
    backgroundColor: '#fee2e2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#fca5a5',
  },
  warningIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: '#991b1b',
    fontWeight: '500',
  },
  tipsBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#93c5fd',
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e3a8a',
  },
  tipItem: {
    fontSize: 12,
    lineHeight: 20,
    color: '#1e40af',
    marginBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  cancelButton: {
    backgroundColor: '#f3f4f6',
  },
  confirmButton: {
    backgroundColor: '#6366f1',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});

