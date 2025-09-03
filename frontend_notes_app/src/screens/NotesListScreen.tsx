import React, { useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppState } from '../state/AppState';
import { useTheme } from '../theme/ThemeContext';
import NoteItem from '../components/NoteItem';
import FAB from '../components/FAB';
import FolderDrawer from '../components/FolderDrawer';
import { Note } from '../types';

type Props = {
  onOpenEditor: (note?: Note) => void;
};

const NotesListScreen: React.FC<Props> = ({ onOpenEditor }) => {
  const { theme } = useTheme();
  const { notes, removeNote, loading } = useAppState();
  const [drawerVisible, setDrawerVisible] = useState(false);

  const confirmDelete = (id: number) => {
    Alert.alert('Delete note', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => removeNote(id) },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FolderDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <View
        style={[
          styles.topRow,
          { borderColor: theme.border, backgroundColor: theme.card },
        ]}
      >
        <Pressable onPress={() => setDrawerVisible(true)} style={styles.menuBtn}>
          <Text style={[styles.menuText, { color: theme.primary }]}>☰</Text>
        </Pressable>
        <Text style={[styles.title, { color: theme.text }]}>Notes</Text>
        <View style={{ width: 32 }} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <Text style={{ color: theme.mutedText }}>Loading...</Text>
        </View>
      ) : notes.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: theme.mutedText, textAlign: 'center' }}>
            No notes yet. Tap the + button to create your first note.
          </Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{ padding: 12 }}
          data={notes}
          keyExtractor={(n) => String(n.id)}
          renderItem={({ item }) => (
            <NoteItem
              note={item}
              onPress={() => onOpenEditor(item)}
              onDelete={() => confirmDelete(item.id)}
            />
          )}
        />
      )}

      <FAB onPress={() => onOpenEditor()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topRow: {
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
  title: { fontSize: 20, fontWeight: '800', flex: 1, textAlign: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
});

export default NotesListScreen;
