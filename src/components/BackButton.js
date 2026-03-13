import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function BackButton({ navigation }) {
  return (
    <TouchableOpacity style={styles.btn} onPress={navigation.goBack}>
      <Text style={styles.text}>← Back</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    marginBottom: 16,
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
});
