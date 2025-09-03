export type Folder = {
  id: number;
  name: string;
  createdAt: number; // epoch ms
  updatedAt: number;
};

export type Note = {
  id: number;
  title: string;
  content: string;
  folderId: number | null;
  createdAt: number;
  updatedAt: number;
};

export type DBNoteRow = {
  id: number;
  title: string;
  content: string;
  folder_id: number | null;
  created_at: number;
  updated_at: number;
};

export type DBFolderRow = {
  id: number;
  name: string;
  created_at: number;
  updated_at: number;
};

export const mapNoteFromRow = (r: DBNoteRow): Note => ({
  id: r.id,
  title: r.title,
  content: r.content,
  folderId: r.folder_id,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

export const mapFolderFromRow = (r: DBFolderRow): Folder => ({
  id: r.id,
  name: r.name,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});
