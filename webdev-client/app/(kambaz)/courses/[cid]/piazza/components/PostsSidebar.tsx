import { useState } from "react";
import { usePazzaStore } from "../../../../store/pazzaStore";
import PostWeekGroups from "./PostWeekGroups";
import { btnIcon, btnPrimary, inputFull } from "../styles";
import { useAccountContext } from "../../../../account/AccountContext";
import { canViewPost } from "../utils/visibility";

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
  const { currentUser } = useAccountContext();
  const [expanded, setExpanded] = useState(true);
  const [query, setQuery] = useState("");

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  // posts filtered by per post visibility, current folder selection and search query
  const posts = usePazzaStore((s) => s.posts)
    .filter((p) => canViewPost(p, currentUser))
    .filter(
      (p) => (selectedFolderId ? p.folders.includes(selectedFolderId) : true) // wildcard for all folders
    )
    .filter((p) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      // partial match on summary or details
      return (
        p.summary.toLowerCase().includes(q) ||
        p.details.toLowerCase().includes(q)
      );
    })
    .slice()
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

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
      <input
        placeholder="Search posts..."
        className={inputFull}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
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
