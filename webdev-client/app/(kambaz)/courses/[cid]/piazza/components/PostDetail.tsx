"use client";

import { useState, useEffect, useRef } from "react";
import { useAccountContext } from "@/app/(kambaz)/account/AccountContext";
import { canManageContent } from "../utils/permissions";
import { btnLink, btnGhost } from "../styles";
import MarkdownView from "./shared/MarkdownView";
import AnswersSection from "./AnswersSection";
import FollowupDiscussion from "./FollowupDiscussion";
import { usePazzaStore } from "../../../../store/pazzaStore";

type Props = {
  postId: string;
  onEditPost: (postId: string) => void; // page opens NewPostForm with initialPost
};

function formatTime(iso: string) {
  return new Date(iso).toLocaleString();
}

export default function PostDetail({ postId, onEditPost }: Props) {
  const post = usePazzaStore((s) => s.posts.find((p) => p._id === postId));
  const folders = usePazzaStore((s) => s.folders);
  const { currentUser } = useAccountContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const deletePostRemote = usePazzaStore((s) => s.deletePostRemote);
  const markPostViewedRemote = usePazzaStore((s) => s.markPostViewedRemote);

  // track view event
  useEffect(() => {
    if (!post || !currentUser?._id) return;
    if (post.viewers.includes(currentUser._id)) return;
    markPostViewedRemote(post._id, currentUser._id);
  }, [post, currentUser?._id, markPostViewedRemote]);

  // fix for action menu should close when clicking outside
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  if (!post) return <p className="text-sm text-neutral-500">Post not found</p>;

  const canManage = canManageContent(currentUser, post.author);

  // list of folder names for the post
  const folderNames = post.folders
    .map((id) => folders.find((f) => f._id === id)?.name ?? id)
    .join(", ");

  return (
    <div id="wd-pazza-post-detail" className="space-y-6">
      <div className="rounded-lg border border-neutral-200 p-3">
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold">{post.summary}</h2>
            <p className="text-xs text-neutral-500">
              {post.viewers.length} views · Folders: {folderNames}
            </p>
            <div className="text-sm text-neutral-600">
              <span>{post.author}</span>
              <span className="text-neutral-400">
                {" "}
                · {formatTime(post.createdAt)}
              </span>
            </div>
          </div>

          {canManage ? (
            <div className="relative flex items-center gap-2">
              <button
                type="button"
                className={`${btnLink} inline-flex h-8 items-center`}
                onClick={() => onEditPost(post._id)}
              >
                Edit
              </button>
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  className={`${btnGhost} inline-flex h-8 items-center`}
                  onClick={() => setMenuOpen((o) => !o)}
                >
                  Actions ▾
                </button>
                {menuOpen ? (
                  <div className="absolute right-0 top-full z-10 mt-1 w-28 rounded border bg-white py-1 text-sm shadow">
                    <button
                      type="button"
                      className="block w-full border-0 bg-transparent px-3 py-1 text-left hover:bg-neutral-50"
                      onClick={() => {
                        setMenuOpen(false);
                        onEditPost(post._id);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="block w-full border-0 bg-transparent px-3 py-1 text-left text-red-600 hover:bg-neutral-50"
                      onClick={() => {
                        setMenuOpen(false);
                        deletePostRemote(post._id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

        <MarkdownView source={post.details} />
      </div>

      {post.type === "QUESTION" ? <AnswersSection postId={post._id} /> : null}
      <FollowupDiscussion postId={post._id} />
    </div>
  );
}
