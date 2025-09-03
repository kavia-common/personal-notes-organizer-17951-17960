# Frontend Notes App

A modern React Native (Expo) notes app with:
- Create, edit, delete notes
- Organize notes in folders
- Search notes
- SQLite local sync (via expo-sqlite)
- Light/Dark theme toggle
- Top bar, drawer for folders, scrollable notes list, floating action button

## Development
- Install dependencies: `npm install`
- Run development: `npm start` (Expo)
- Android: `npm run android`
- iOS: `npm run ios` (macOS)
- Web: `npm run web`

## Notes
- SQLite database file: `notes.db` (managed by expo-sqlite)
- Folder behaviors:
  - Deleting a folder moves its notes to Unfiled.
  - "All Notes" shows every note.
  - "Unfiled" shows notes with no folder.
- Theme toggle is available in the Folders drawer.
