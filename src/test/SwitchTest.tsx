import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

const COLORS = {
  primary: '#FF6B35',
  secondary: '#1E3A8A',
  light: '#E2E8F0',
  dark: '#374151',
};

export default function SwitchTest() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const toggleSwitch = (value: boolean) => {
    setIsEnabled(value);
  };

  const toggleNotifications = (value: boolean) => {
    setNotifications(value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Switch Component Test</Text>
      
      <View style={styles.switchRow}>
        <Text style={styles.label}>Test Switch 1</Text>
        <Switch
          trackColor={{ false: '#E2E8F0', true: '#FF8A5C' }}
          thumbColor={isEnabled ? '#FF6B35' : '#94A3B8'}
          ios_backgroundColor="#E2E8F0"
          onValueChange={(value: boolean) => toggleSwitch(value)}
          value={isEnabled}
        />
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.label}>Test Switch 2</Text>
        <Switch
          trackColor={{ false: '#E2E8F0', true: '#FF8A5C' }}
          thumbColor={notifications ? '#FF6B35' : '#94A3B8'}
          ios_backgroundColor="#E2E8F0"
          onValueChange={(value: boolean) => toggleNotifications(value)}
          value={notifications}
        />
      </View>

      <Text style={styles.status}>
        Switch 1: {isEnabled ? 'ON' : 'OFF'}
      </Text>
      <Text style={styles.status}>
        Switch 2: {notifications ? 'ON' : 'OFF'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: COLORS.secondary,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  label: {
    fontSize: 16,
    color: COLORS.dark,
  },
  status: {
    fontSize: 14,
    color: COLORS.secondary,
    marginTop: 10,
    textAlign: 'center',
  },
});