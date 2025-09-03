import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { Folder, Note } from '../types';
import {
  initDatabase,
  getFolders,
  getNotes,
  createFolder,
  renameFolder,
  deleteFolder,
  createNote,
  updateNote,
  deleteNote,
} from '../storage/database';

type State = {
  folders: Folder[];
  notes: Note[];
  selectedFolderId: number | null | undefined; // undefined = all, null = unfiled, number = specific
  search: string;
  loading: boolean;
};

type Action =
  | { type: 'SET_FOLDERS'; folders: Folder[] }
  | { type: 'SET_NOTES'; notes: Note[] }
  | { type: 'SET_SELECTED_FOLDER'; folderId: State['selectedFolderId'] }
  | { type: 'SET_SEARCH'; search: string }
  | { type: 'SET_LOADING'; loading: boolean };

const initialState: State = {
  folders: [],
  notes: [],
  selectedFolderId: undefined,
  search: '',
  loading: true,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_FOLDERS':
      return { ...state, folders: action.folders };
    case 'SET_NOTES':
      return { ...state, notes: action.notes };
    case 'SET_SELECTED_FOLDER':
      return { ...state, selectedFolderId: action.folderId };
    case 'SET_SEARCH':
      return { ...state, search: action.search };
    case 'SET_LOADING':
      return { ...state, loading: action.loading };
    default:
      return state;
  }
}

type AppContextType = State & {
  refresh: () => Promise<void>;
  setSearch: (q: string) => void;
  setSelectedFolder: (folderId: State['selectedFolderId']) => void;

  addFolder: (name: string) => Promise<void>;
  editFolder: (id: number, name: string) => Promise<void>;
  removeFolder: (id: number) => Promise<void>;

  addNote: (title: string, content: string, folderId?: number | null) => Promise<Note>;
  editNote: (id: number, patch: Partial<Pick<Note, 'title' | 'content' | 'folderId'>>) => Promise<void>;
  removeNote: (id: number) => Promise<void>;
};

const AppContext = createContext<AppContextType>({} as unknown as AppContextType);

// PUBLIC_INTERFACE
export const useAppState = () => useContext(AppContext);

// PUBLIC_INTERFACE
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const load = async () => {
    dispatch({ type: 'SET_LOADING', loading: true });
    await initDatabase();
    const [folders, notes] = await Promise.all([
      getFolders(),
      getNotes(state.selectedFolderId, state.search),
    ]);
    dispatch({ type: 'SET_FOLDERS', folders });
    dispatch({ type: 'SET_NOTES', notes });
    dispatch({ type: 'SET_LOADING', loading: false });
  };

  useEffect(() => {
    // initial load
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // refresh notes when filter/search changes
    const refreshNotes = async () => {
      const notes = await getNotes(state.selectedFolderId, state.search);
      dispatch({ type: 'SET_NOTES', notes });
    };
    refreshNotes();
  }, [state.selectedFolderId, state.search]);

  const value = useMemo<AppContextType>(() => {
    return {
      ...state,
      refresh: load,
      setSearch: (q) => dispatch({ type: 'SET_SEARCH', search: q }),
      setSelectedFolder: (id) => dispatch({ type: 'SET_SELECTED_FOLDER', folderId: id }),

      addFolder: async (name: string) => {
        await createFolder(name);
        const folders = await getFolders();
        dispatch({ type: 'SET_FOLDERS', folders });
      },
      editFolder: async (id: number, name: string) => {
        await renameFolder(id, name);
        const folders = await getFolders();
        dispatch({ type: 'SET_FOLDERS', folders });
      },
      removeFolder: async (id: number) => {
        await deleteFolder(id);
        const folders = await getFolders();
        dispatch({ type: 'SET_FOLDERS', folders });
        const notes = await getNotes(state.selectedFolderId, state.search);
        dispatch({ type: 'SET_NOTES', notes });
      },

      addNote: async (title, content, folderId) => {
        const note = await createNote({ title, content, folderId: folderId ?? null });
        const notes = await getNotes(state.selectedFolderId, state.search);
        dispatch({ type: 'SET_NOTES', notes });
        return note;
      },
      editNote: async (id, patch) => {
        await updateNote(id, {
          title: patch.title,
          content: patch.content,
          folderId: patch.folderId ?? null,
        });
        const notes = await getNotes(state.selectedFolderId, state.search);
        dispatch({ type: 'SET_NOTES', notes });
      },
      removeNote: async (id) => {
        await deleteNote(id);
        const notes = await getNotes(state.selectedFolderId, state.search);
        dispatch({ type: 'SET_NOTES', notes });
      },
    };
  }, [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
