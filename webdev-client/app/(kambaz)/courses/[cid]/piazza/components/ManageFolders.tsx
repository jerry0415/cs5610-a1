"use client";

import { useState } from "react";
import type { PazzaFolder } from "../types";

type Props = {
  folders: PazzaFolder[];
  courseId: string;
  onChange: (folders: PazzaFolder[]) => void;
};

export default function ManageFolders({ folders, courseId, onChange }: Props) {
  const [newName, setNewName] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addFolder = () => {
    const name = newName.trim();
    if (!name) return;
    onChange([
      ...folders,
      { _id: `f-${folders.length + 1}`, name, course: courseId },
    ]);
    setNewName("");
  };

  const deleteSelected = () => {
    onChange(folders.filter((f) => !selectedIds.includes(f._id)));
    setSelectedIds([]);
  };

  const startEdit = (f: PazzaFolder) => {
    setEditingId(f._id);
    setEditName(f.name);
  };

  const saveEdit = () => {
    if (!editingId) return;
    onChange(
      folders.map((f) =>
        f._id === editingId ? { ...f, name: editName.trim() || f.name } : f
      )
    );
    setEditingId(null);
  };

  return (
    <div id="wd-pazza-mfs" className="max-w-lg space-y-4">
      <h3 className="font-semibold">Configure Class Folders</h3>

      <div className="flex gap-2">
        <input
          className="flex-1 rounded border px-2 py-1 text-sm"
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
      </div>

      <button
        type="button"
        className="rounded border px-3 py-1 text-sm text-red-600 disabled:opacity-40"
        disabled={selectedIds.length === 0}
        onClick={deleteSelected}
      >
        Delete selected folders
      </button>

      <ul className="space-y-2">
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
                  className="flex-1 rounded border px-2 py-1"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button
                  type="button"
                  className="text-blue-700"
                  onClick={saveEdit}
                >
                  Save
                </button>
                <button type="button" onClick={() => setEditingId(null)}>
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
                  className="text-blue-700"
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
