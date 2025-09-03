import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type Props = { onPress: () => void; label?: string };

const FAB: React.FC<Props> = ({ onPress, label = '+' }) => {
  const { theme } = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.fab, { backgroundColor: theme.accent, shadowColor: '#000' }]}>
      <Text style={[styles.fabText, { color: theme.fabText }]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  fabText: { fontSize: 28, fontWeight: '900' },
});

export default FAB;
