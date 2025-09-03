import React, { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Text, TextInput, View, FlatList } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppState';
import { Folder } from '../types';

type Props = {
  visible: boolean;
  onClose: () => void;
};

const FolderDrawer: React.FC<Props> = ({ visible, onClose }) => {
  const { theme, toggleTheme } = useTheme();
  const { folders, selectedFolderId, setSelectedFolder, addFolder, editFolder, removeFolder } = useAppState();
  const [name, setName] = useState('');
  const [editing, setEditing] = useState<Folder | null>(null);

  const entries = useMemo(() => {
    const special: Array<{ key: string; label: string; folderId: number | null | undefined }> = [
      { key: 'all', label: 'All Notes', folderId: undefined },
      { key: 'unfiled', label: 'Unfiled', folderId: null },
    ];
    const fs = folders.map((f) => ({ key: `f-${f.id}`, label: f.name, folderId: f.id }));
    return [...special, ...fs];
  }, [folders]);

  const activeCheck = (folderId: number | null | undefined) => {
    if (folderId === undefined && selectedFolderId === undefined) return true;
    if (folderId === null && selectedFolderId === null) return true;
    if (typeof folderId === 'number' && selectedFolderId === folderId) return true;
    return false;
  };

  const handleAddFolder = async () => {
    if (!name.trim()) return;
    await addFolder(name.trim());
    setName('');
  };

  const confirmRename = (f: Folder) => {
    setEditing(f);
    setName(f.name);
  };

  const handleSaveRename = async () => {
    if (editing) {
      const newName = name.trim();
      if (newName.length === 0) return;
      await editFolder(editing.id, newName);
      setEditing(null);
      setName('');
    }
  };

  const handleDelete = (f: Folder) => {
    Alert.alert('Delete folder', `Delete "${f.name}"? Notes will be moved to Unfiled.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => removeFolder(f.id) },
    ]);
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={[styles.backdrop]} />
      <View style={[styles.drawer, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: theme.text }]}>Folders</Text>
          <Pressable onPress={toggleTheme} style={[styles.themeBtn, { borderColor: theme.border }]}>
            <Text style={{ color: theme.text }}>{theme.mode === 'light' ? 'Dark' : 'Light'}</Text>
          </Pressable>
        </View>

        <FlatList
          data={entries}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => {
            const active = activeCheck(item.folderId);
            const isRealFolder = typeof item.folderId === 'number';
            const folder = isRealFolder ? folders.find((f) => f.id === item.folderId)! : null;

            return (
              <View style={[styles.row, active && { backgroundColor: theme.background }]}>
                <Pressable
                  style={styles.rowPress}
                  onPress={() => {
                    setSelectedFolder(item.folderId);
                    onClose();
                  }}
                >
                  <Text style={[styles.rowText, { color: theme.text }]}>{item.label}</Text>
                </Pressable>
                {folder && (
                  <View style={styles.rowActions}>
                    <Pressable style={styles.actionBtn} onPress={() => confirmRename(folder)}>
                      <Text style={{ color: theme.accent }}>Rename</Text>
                    </Pressable>
                    <Pressable style={styles.actionBtn} onPress={() => handleDelete(folder)}>
                      <Text style={{ color: theme.danger }}>Delete</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            );
          }}
          ItemSeparatorComponent={() => <View style={[styles.sep, { backgroundColor: theme.border }]} />}
        />

        <View style={styles.newFolderRow}>
          <TextInput
            placeholder="New folder name"
            placeholderTextColor={theme.mutedText}
            value={name}
            onChangeText={setName}
            style={[
              styles.input,
              {
                color: theme.text,
                borderColor: theme.border,
                backgroundColor: theme.background,
              },
            ]}
          />
          <Pressable
            onPress={editing ? handleSaveRename : handleAddFolder}
            style={[styles.addBtn, { backgroundColor: theme.primary }]}
          >
            <Text style={[styles.addBtnText, { color: theme.fabText }]}>{editing ? 'Save' : 'Add'}</Text>
          </Pressable>
        </View>

        <Pressable onPress={onClose} style={[styles.closeBtn, { borderColor: theme.border }]}>
          <Text style={{ color: theme.text }}>Close</Text>
        </Pressable>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '82%',
    borderRightWidth: 1,
    paddingTop: 56,
    paddingHorizontal: 12,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  themeBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  row: { borderRadius: 12, paddingVertical: 8, paddingHorizontal: 8 },
  rowPress: { paddingVertical: 6 },
  rowText: { fontSize: 16, fontWeight: '600' },
  rowActions: { flexDirection: 'row', gap: 10, marginTop: 6 },
  actionBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  sep: { height: 1, opacity: 0.6 },
  newFolderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  input: { flex: 1, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 },
  addBtn: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  addBtnText: { fontWeight: '700' },
  closeBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 18,
  },
});

export default FolderDrawer;
