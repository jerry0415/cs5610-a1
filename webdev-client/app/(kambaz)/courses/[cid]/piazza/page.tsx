"use client";

import { useState } from "react";
import FolderFilters from "./components/FolderFilters";
import { MOCK_FOLDERS } from "./mockData";
import PostsSidebar from "./components/PostsSidebar";

export default function Piazza() {
  // applied folder filter
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  return (
    <div id="wd-piazza">
      <FolderFilters
        folders={MOCK_FOLDERS}
        selectedFolderId={selectedFolderId}
        onSelect={setSelectedFolderId}
      />

      <div className="mt-3 flex min-h-0 flex-1 gap-4">
        <div className="overflow-y-auto border-r border-neutral-200 pr-3">
          <PostsSidebar selectedFolderId={selectedFolderId} />
        </div>
        <div className="min-w-0 flex-1 overflow-y-auto">
          {/* <ClassAtAGlance /> */}
          ClassAtAGlance
        </div>
      </div>
    </div>
  );
}
