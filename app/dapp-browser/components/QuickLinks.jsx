import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';

const QUICK_LINKS = [
  { label: '📱 本地 (3000)', url: 'http://localhost:3000' },
  { label: '🌐 局域网 (3000)', url: 'http://192.168.0.106:3000' },
  { label: '🌐 局域网 (8000)', url: 'http://192.168.0.106:8000' },
];

export default function QuickLinks({ onSelectUrl }) {
  return (
    <View style={styles.container}>
      {QUICK_LINKS.map((link, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => onSelectUrl(link.url)}
          style={styles.chip}
        >
          <ThemedText style={styles.chipText}>{link.label}</ThemedText>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    gap: 10,
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  chipText: {
    fontSize: 12,
    color: '#1e40af',
    fontWeight: '600',
  },
});
