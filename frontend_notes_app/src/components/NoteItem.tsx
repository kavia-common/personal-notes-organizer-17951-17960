import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Note } from '../types';
import { useTheme } from '../theme/ThemeContext';

type Props = {
  note: Note;
  onPress: () => void;
  onDelete: () => void;
};

const NoteItem: React.FC<Props> = ({ note, onPress, onDelete }) => {
  const { theme } = useTheme();

  const snippet = note.content.replace(/\n+/g, ' ').slice(0, 120);

  return (
    <Pressable onPress={onPress} style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
        {note.title || 'Untitled'}
      </Text>
      {!!snippet && (
        <Text style={[styles.snippet, { color: theme.mutedText }]} numberOfLines={2}>
          {snippet}
        </Text>
      )}
      <View style={styles.actions}>
        <Text style={[styles.time, { color: theme.mutedText }]}>
          {new Date(note.updatedAt).toLocaleString()}
        </Text>
        <Pressable onPress={onDelete} style={styles.deleteBtn}>
          <Text style={{ color: theme.danger }}>Delete</Text>
        </Pressable>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 10,
  },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  snippet: { fontSize: 14 },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  time: { fontSize: 12 },
  deleteBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
});

export default NoteItem;
