import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppState';

type Props = {
  onOpenDrawer: () => void;
  onAddNote: () => void;
};

const TopBar: React.FC<Props> = ({ onOpenDrawer, onAddNote }) => {
  const { theme } = useTheme();
  const { setSearch } = useAppState();
  const [value, setValue] = useState('');

  const submitSearch = () => {
    setSearch(value);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Pressable onPress={onOpenDrawer} style={styles.menuBtn}>
        <Text style={[styles.menuText, { color: theme.primary }]}>☰</Text>
      </Pressable>

      <TextInput
        placeholder="Search notes..."
        placeholderTextColor={theme.mutedText}
        value={value}
        onChangeText={setValue}
        onSubmitEditing={submitSearch}
        style={[
          styles.search,
          {
            borderColor: theme.border,
            color: theme.text,
            backgroundColor: theme.background,
          },
        ]}
        returnKeyType="search"
      />

      <Pressable onPress={onAddNote} style={[styles.addBtn, { backgroundColor: theme.primary }]}>
        <Text style={[styles.addText, { color: theme.fabText }]}>＋</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 48,
    paddingBottom: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuBtn: { padding: 8, borderRadius: 10 },
  menuText: { fontSize: 22, fontWeight: '800' },
  search: { flex: 1, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 },
  addBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12 },
  addText: { fontSize: 20, fontWeight: '900' },
});

export default TopBar;
