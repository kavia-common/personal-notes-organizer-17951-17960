import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { Note } from '../types';
import { useAppState } from '../state/AppState';

type Props = {
  note?: Note;
  onBack: () => void;
};

const NoteEditorScreen: React.FC<Props> = ({ note, onBack }) => {
  const { theme } = useTheme();
  const { addNote, editNote, folders } = useAppState();
  const isNew = !note;

  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  const [folderId, setFolderId] = useState<number | null>(note?.folderId ?? null);

  useEffect(() => {
    setTitle(note?.title ?? '');
    setContent(note?.content ?? '');
    setFolderId(note?.folderId ?? null);
  }, [note]);

  const canSave = useMemo(() => title.trim().length > 0 || content.trim().length > 0, [title, content]);

  const handleSave = async () => {
    if (!canSave) {
      Alert.alert('Empty note', 'Please add a title or content.');
      return;
    }
    if (isNew) {
      await addNote(title.trim(), content, folderId ?? null);
    } else {
      await editNote(note!.id, { title: title.trim(), content, folderId });
    }
    onBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.topRow, { borderColor: theme.border, backgroundColor: theme.card }]}>
        <Pressable onPress={onBack} style={styles.topBtn}>
          <Text style={{ color: theme.primary }}>Back</Text>
        </Pressable>
        <Text style={[styles.topTitle, { color: theme.text }]}>{isNew ? 'New Note' : 'Edit Note'}</Text>
        <Pressable onPress={handleSave} style={[styles.saveBtn, { backgroundColor: theme.primary }]}>
          <Text style={{ color: theme.fabText, fontWeight: '800' }}>Save</Text>
        </Pressable>
      </View>

      <View style={{ padding: 12, gap: 10 }}>
        <TextInput
          placeholder="Title"
          placeholderTextColor={theme.mutedText}
          value={title}
          onChangeText={setTitle}
          style={[
            styles.titleInput,
            { color: theme.text, borderColor: theme.border, backgroundColor: theme.card },
          ]}
        />
        <View style={styles.folderRow}>
          <Text style={{ color: theme.mutedText, marginRight: 8 }}>Folder:</Text>
          <Pressable
            onPress={() => setFolderId(null)}
            style={[
              styles.pill,
              {
                backgroundColor: folderId === null ? theme.secondary : theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={{ color: theme.mode === 'light' ? '#000' : '#0B1220' }}>Unfiled</Text>
          </Pressable>
          {folders.map((f) => (
            <Pressable
              key={f.id}
              onPress={() => setFolderId(f.id)}
              style={[
                styles.pill,
                {
                  backgroundColor: folderId === f.id ? theme.secondary : theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={{ color: theme.mode === 'light' ? '#000' : '#0B1220' }}>{f.name}</Text>
            </Pressable>
          ))}
        </View>
        <TextInput
          placeholder="Start writing..."
          placeholderTextColor={theme.mutedText}
          value={content}
          onChangeText={setContent}
          style={[
            styles.contentInput,
            { color: theme.text, borderColor: theme.border, backgroundColor: theme.card },
          ]}
          multiline
          textAlignVertical="top"
        />
      </View>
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
  topBtn: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 },
  topTitle: { flex: 1, textAlign: 'center', fontWeight: '800', fontSize: 18 },
  saveBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  titleInput: { fontSize: 18, fontWeight: '700', padding: 12, borderRadius: 12, borderWidth: 1 },
  folderRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  pill: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  contentInput: { minHeight: 300, borderRadius: 12, borderWidth: 1, padding: 12, fontSize: 16 },
});

export default NoteEditorScreen;
