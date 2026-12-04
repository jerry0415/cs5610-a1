import { useState } from "react";
import { MOCK_POSTS } from "../mockData";
import PostWeekGroups from "./PostWeekGroups";
import { btnIcon, btnPrimary, inputFull } from "../styles";

export default function PostsSidebar({
  selectedFolderId,
  selectedPostId,
  onNewPost,
  onSelectPost,
}: {
  selectedFolderId: string | null;
  selectedPostId: string | null;
  onNewPost: () => void;
  onSelectPost: (postId: string) => void;
}) {
  const [expanded, setExpanded] = useState(true);

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  const posts = MOCK_POSTS.filter((p) =>
    selectedFolderId ? p.folders.includes(selectedFolderId) : true
  )
    .slice()
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  if (!expanded) {
    return (
      <div id="wd-pazza-lops" className="w-auto">
        <button type="button" onClick={toggleExpanded} className={btnIcon}>
          ▶
        </button>
      </div>
    );
  }

  return (
    <div id="wd-pazza-lops" className="w-72">
      <div className="mb-2 flex gap-2">
        <button type="button" onClick={toggleExpanded} className={btnIcon}>
          ◀
        </button>
        <button type="button" onClick={onNewPost} className={btnPrimary}>
          New Post
        </button>
      </div>
      <input placeholder="Search posts..." className={inputFull} />
      <hr className="my-2 border-neutral-200" />
      <div className="flex flex-col gap-2">
        <PostWeekGroups
          posts={posts}
          selectedPostId={selectedPostId}
          onSelectPost={onSelectPost}
        />
      </div>
    </div>
  );
}
