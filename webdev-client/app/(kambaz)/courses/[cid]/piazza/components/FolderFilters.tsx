"use client";

import type { PazzaFolder } from "../types";

type Props = {
  folders: PazzaFolder[];
  selectedFolderId: string | null;
  onSelect: (folderId: string | null) => void;
};

export default function FolderFilters({
  folders,
  selectedFolderId,
  onSelect,
}: Props) {
  return (
    <div
      id="wd-pazza-folder-filters"
      className="flex flex-wrap gap-3 border-b border-neutral-200 py-2 text-sm"
    >
      {folders.map((folder) => {
        const active = selectedFolderId === folder._id;
        return (
          <button
            key={folder._id}
            type="button"
            onClick={() => onSelect(active ? null : folder._id)}
            className={
              active
                ? "font-semibold text-blue-700 underline"
                : "text-neutral-600 hover:text-neutral-900"
            }
          >
            {folder.name}
          </button>
        );
      })}
    </div>
  );
}
