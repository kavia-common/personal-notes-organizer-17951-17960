import React, { useState } from 'react';
import { Note } from '../types';
import NotesListScreen from '../screens/NotesListScreen';
import NoteEditorScreen from '../screens/NoteEditorScreen';

type Route =
  | { name: 'list' }
  | { name: 'editor'; params?: { note?: Note } };

// PUBLIC_INTERFACE
export default function AppNavigator() {
  const [route, setRoute] = useState<Route>({ name: 'list' });

  if (route.name === 'editor') {
    return (
      <NoteEditorScreen
        note={route.params?.note}
        onBack={() => setRoute({ name: 'list' })}
      />
    );
  }

  return (
    <NotesListScreen
      onOpenEditor={(note) => setRoute({ name: 'editor', params: { note } })}
    />
  );
}
