"use client";

import { useState } from "react";
import type { PazzaFolder } from "../types";
import { inputClass, btnPrimary, btnSecondary } from "../styles";
import { usePazzaStore } from "../../../../store/pazzaStore";

type Props = {
  folders: PazzaFolder[];
  courseId: string;
};

export default function ManageFolders({ folders, courseId }: Props) {
  const [newName, setNewName] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const createFolder = usePazzaStore((s) => s.createFolder);
  const deleteFoldersRemote = usePazzaStore((s) => s.deleteFoldersRemote);
  const renameFolder = usePazzaStore((s) => s.renameFolder);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addFolder = async () => {
    const name = newName.trim();
    if (!name) return;
    await createFolder(courseId, name);
    setNewName("");
  };

  const deleteSelected = async () => {
    if (selectedIds.length === 0) return;
    await deleteFoldersRemote(selectedIds);
    setSelectedIds([]);
  };

  const startEdit = (f: PazzaFolder) => {
    setEditingId(f._id);
    setEditName(f.name);
  };

  const saveEdit = async () => {
    if (!editingId) return;
    const name = editName.trim();
    if (!name) return;
    await renameFolder({ _id: editingId, name });
    setEditingId(null);
  };

  return (
    <div id="wd-pazza-mfs" className="max-w-lg space-y-4">
      <h3 className="font-semibold mt-4">Configure Class Folders</h3>
      <p className="text-sm text-neutral-500">
        Create and manage folders for your class.
      </p>

      <div className="flex gap-2">
        <input
          className={inputClass}
          placeholder="New folder name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
          onClick={addFolder}
        >
          Add Folder
        </button>

        <button
          type="button"
          className={btnSecondary}
          disabled={selectedIds.length === 0}
          onClick={deleteSelected}
        >
          Delete selected folders
        </button>
      </div>

      <ul className="space-y-2 pl-0">
        {folders.map((f) => (
          <li
            key={f._id}
            className="flex items-center gap-2 rounded border border-neutral-200 px-2 py-2 text-sm"
          >
            <input
              type="checkbox"
              id={`folder-${f._id}`}
              checked={selectedIds.includes(f._id)}
              onChange={() => toggleSelect(f._id)}
            />
            {editingId === f._id ? (
              <>
                <input
                  className={inputClass}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button type="button" className={btnPrimary} onClick={saveEdit}>
                  Save
                </button>
                <button
                  type="button"
                  className={btnSecondary}
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <label className="flex-1" htmlFor={`folder-${f._id}`}>
                  {f.name}
                </label>
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={() => startEdit(f)}
                >
                  Edit
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
