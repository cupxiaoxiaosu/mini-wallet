import React, { useRef } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';

export default function UrlBar({ defaultUrl, onLoadUrl }) {
  const inputRef = useRef(defaultUrl);

  const handleLoad = () => {
    const url = inputRef.current?.trim();
    if (!url) {
      Alert.alert('错误', '请输入 DApp URL');
      return;
    }
    onLoadUrl(url);
  };

  return (
    <View style={styles.container}>
      <TextInput
        defaultValue={defaultUrl}
        onChangeText={(text) => { inputRef.current = text; }}
        placeholder="输入 DApp URL..."
        placeholderTextColor="#999"
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="go"
        onSubmitEditing={handleLoad}
        keyboardType="url"
      />
      <TouchableOpacity onPress={handleLoad} style={styles.button}>
        <ThemedText style={styles.buttonText}>GO</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#f9fafb',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 40,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    fontSize: 13,
    color: '#000',
  },
  button: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

