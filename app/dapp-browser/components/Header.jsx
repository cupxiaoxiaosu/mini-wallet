import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Header({ onBack, onToggleQuickLinks }) {
  return (
    <ThemedView style={styles.header}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <ThemedText style={styles.backText}>← 返回</ThemedText>
      </TouchableOpacity>
      <ThemedText type="subtitle" style={styles.title}>
        DApp 浏览器
      </ThemedText>
      <TouchableOpacity onPress={onToggleQuickLinks} style={styles.linkButton}>
        <ThemedText style={styles.linkIcon}>🔗</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 5,
  },
  backText: {
    fontSize: 16,
    color: '#6366f1',
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  linkButton: {
    padding: 5,
  },
  linkIcon: {
    fontSize: 20,
  },
});

