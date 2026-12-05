"use client";

import { useState } from "react";
import FolderFilters from "./components/FolderFilters";
import PostsSidebar from "./components/PostsSidebar";
import ClassAtAGlance from "./components/ClassAtAGlance";
import NewPostForm from "./components/NewPostForm";
import PostDetail from "./components/PostDetail";
import { usePazzaStore } from "../../../store/pazzaStore";
import type { PazzaPost } from "./types";

// What to be displayed in the post screen
type Panel = "glance" | "new" | "detail";

export default function Piazza() {
  // applied folder filter
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [panel, setPanel] = useState<Panel>("glance");
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const posts = usePazzaStore((s) => s.posts);

  const openNewPost = () => {
    // clears any selected post
    setSelectedPostId(null);
    setPanel("new");
  };
  const openPost = (postId: string) => {
    setSelectedPostId(postId);
    setPanel("detail");
  };

  const openEditPost = (postId: string) => {
    setSelectedPostId(postId);
    setPanel("new");
  };

  const showGlance = () => {
    setSelectedPostId(null);
    setPanel("glance");
  };

  return (
    <div id="wd-piazza">
      <FolderFilters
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
          {panel === "detail" && selectedPostId && (
            <PostDetail postId={selectedPostId} onEditPost={openEditPost} />
          )}
          {panel === "new" && (
            <NewPostForm
              initialPost={
                selectedPostId
                  ? posts.find((p: PazzaPost) => p._id === selectedPostId)
                  : undefined
              }
              onCancel={() =>
                selectedPostId ? openPost(selectedPostId) : showGlance()
              }
              onCreated={(id) => openPost(id)}
              onUpdated={(id) => openPost(id)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
