"use client";

import type { PazzaFolder } from "../types";
import { folderChipClass } from "../styles";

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
      className="sticky top-12 z-10 flex flex-wrap gap-3 border-b border-neutral-200 bg-white py-2 text-sm"
    >
      {folders.map((folder) => {
        const active = selectedFolderId === folder._id;
        return (
          <button
            key={folder._id}
            type="button"
            onClick={() => onSelect(active ? null : folder._id)}
            className={folderChipClass(active)}
          >
            {folder.name}
          </button>
        );
      })}
    </div>
  );
}
