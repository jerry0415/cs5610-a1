"use client";

import { create } from "zustand";
import type { PazzaFolder } from "../courses/[cid]/piazza/types";
import * as client from "../courses/[cid]/piazza/client";

type PazzaStore = {
  folders: PazzaFolder[];
  setFolders: (folders: PazzaFolder[]) => void;
  addFolder: (folder: PazzaFolder) => void;
  updateFolderLocal: (folder: PazzaFolder) => void;
  removeFolders: (folderIds: string[]) => void;

  // API + store update in one place, to avoid having to maintain both separately
  loadFolders: (courseId: string) => Promise<void>;
  createFolder: (courseId: string, name: string) => Promise<PazzaFolder>;
  renameFolder: (folder: { _id: string; name: string }) => Promise<void>;
  deleteFoldersRemote: (folderIds: string[]) => Promise<void>;
};

export const usePazzaStore = create<PazzaStore>((set) => ({
  folders: [],
  setFolders: (folders) => set({ folders }),
  addFolder: (folder) => set((s) => ({ folders: [...s.folders, folder] })),
  updateFolderLocal: (folder) =>
    set((s) => ({
      folders: s.folders.map((f) => (f._id === folder._id ? folder : f)),
    })),
  removeFolders: (folderIds) =>
    set((s) => ({
      folders: s.folders.filter((f) => !folderIds.includes(f._id)),
    })),

  loadFolders: async (courseId) => {
    const folders = await client.findFoldersForCourse(courseId);
    set({ folders });
  },

  createFolder: async (courseId, name) => {
    const created = await client.createFolderForCourse(courseId, { name });
    set((s) => ({ folders: [...s.folders, created] }));
    return created;
  },

  renameFolder: async (folder) => {
    await client.updateFolder(folder);
    set((s) => ({
      folders: s.folders.map((f) =>
        f._id === folder._id ? { ...f, name: folder.name } : f
      ),
    }));
  },

  deleteFoldersRemote: async (folderIds) => {
    await client.deleteFolders(folderIds);
    set((s) => ({
      folders: s.folders.filter((f) => !folderIds.includes(f._id)),
    }));
  },
}));
