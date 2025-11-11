import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import WalletAdapterFactory from '@/services/adapters';

export default function ChainSwitcher({ currentChain, onSwitchChain }) {
  const supportedChains = WalletAdapterFactory.getSupportedChains();

  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>选择网络</ThemedText>
      <View style={styles.chainList}>
        {supportedChains.map((chain) => {
          const config = WalletAdapterFactory.getChainConfig(chain);
          const isActive = currentChain === chain;

          return (
            <TouchableOpacity
              key={chain}
              onPress={() => onSwitchChain(chain)}
              style={[styles.chainButton, isActive && styles.chainButtonActive]}
            >
              <ThemedText style={[styles.chainIcon, isActive && styles.chainIconActive]}>
                {config.icon}
              </ThemedText>
              <View style={styles.chainInfo}>
                <ThemedText style={[styles.chainName, isActive && styles.chainNameActive]}>
                  {config.name}
                </ThemedText>
                <ThemedText style={[styles.chainSymbol, isActive && styles.chainSymbolActive]}>
                  {config.symbol}
                </ThemedText>
              </View>
              {isActive && (
                <ThemedText style={styles.checkmark}>✓</ThemedText>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    opacity: 0.7,
  },
  chainList: {
    gap: 10,
  },
  chainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 15,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  chainButtonActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#6366f1',
  },
  chainIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  chainIconActive: {
    fontSize: 32,
  },
  chainInfo: {
    flex: 1,
  },
  chainName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  chainNameActive: {
    color: '#6366f1',
  },
  chainSymbol: {
    fontSize: 12,
    opacity: 0.6,
  },
  chainSymbolActive: {
    color: '#6366f1',
    opacity: 0.8,
  },
  checkmark: {
    fontSize: 24,
    color: '#6366f1',
  },
});

