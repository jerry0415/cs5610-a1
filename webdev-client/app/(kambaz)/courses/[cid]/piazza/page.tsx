"use client";

import { useState } from "react";
import FolderFilters from "./components/FolderFilters";
import { MOCK_FOLDERS } from "./mockData";
import PostsSidebar from "./components/PostsSidebar";
import ClassAtAGlance from "./components/ClassAtAGlance";
import NewPostForm from "./components/NewPostForm";
import PostDetail from "./components/PostDetail";

// What to be displayed in the post screen
type Panel = "glance" | "new" | "detail";

export default function Piazza() {
  // applied folder filter
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [panel, setPanel] = useState<Panel>("glance");
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const openNewPost = () => {
    // clears any selected post
    setSelectedPostId(null);
    setPanel("new");
  };
  const openPost = (postId: string) => {
    setSelectedPostId(postId);
    setPanel("detail");
  };
  const showGlance = () => {
    setSelectedPostId(null);
    setPanel("glance");
  };

  return (
    <div id="wd-piazza">
      <FolderFilters
        folders={MOCK_FOLDERS}
        selectedFolderId={selectedFolderId}
        onSelect={setSelectedFolderId}
      />

      <div className="mt-3 flex min-h-0 flex-1 gap-4">
        <div className="overflow-y-auto border-r border-neutral-200 pr-3">
          <PostsSidebar
            selectedFolderId={selectedFolderId}
            selectedPostId={selectedPostId}
            onNewPost={openNewPost}
            onSelectPost={openPost}
          />
        </div>
        <div className="min-w-0 flex-1 overflow-y-auto">
          {panel === "glance" && <ClassAtAGlance />}
          {panel === "new" && (
            <NewPostForm
              folders={MOCK_FOLDERS}
              onCancel={showGlance}
              onCreated={(postId) => openPost(postId)} // later: after API create
            />
          )}
          {panel === "detail" && selectedPostId && (
            <PostDetail postId={selectedPostId} />
          )}
        </div>
      </div>
    </div>
  );
}
