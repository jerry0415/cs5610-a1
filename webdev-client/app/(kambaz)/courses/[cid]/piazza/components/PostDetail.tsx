"use client";

import { MOCK_FOLDERS, MOCK_POSTS } from "../mockData";
import ContentItem from "./shared/ContentItem";
import AnswersSection from "./AnswersSection";
import FollowupDiscussion from "./FollowupDiscussion";

type Props = { postId: string };

function formatTime(iso: string) {
  return new Date(iso).toLocaleString();
}

/**
 * A post consists of 3 sections:
 * 1. The post summary and details
 * 2. The answers section
 * 3. The follow-up discussion
 * @param postId - the id of the post to display
 * @returns
 */
export default function PostDetail({ postId }: Props) {
  const post = MOCK_POSTS.find((p) => p._id === postId);
  if (!post) return <p className="text-sm text-neutral-500">Post not found</p>;

  // the list of folders for the post
  const folderNames = post.folders
    .map((id) => MOCK_FOLDERS.find((f) => f._id === id)?.name ?? id)
    .join(", ");

  return (
    <div id="wd-pazza-post-detail" className="space-y-6">
      <ContentItem
        authorId={post.author}
        authorLabel={post.author}
        timestamp={formatTime(post.createdAt)}
        meta={
          <div className="mb-1 space-y-1">
            <h2 className="text-xl font-bold">{post.summary}</h2>
            <p className="text-xs text-neutral-500">
              {post.views ?? 0} views · Folders: {folderNames}
            </p>
          </div>
        }
        onEdit={() => {
          /* later: edit mode */
        }}
        onDelete={() => {
          /* later */
        }}
        body={<div className="whitespace-pre-wrap">{post.details}</div>}
      />

      {post.type === "QUESTION" ? <AnswersSection postId={post._id} /> : null}

      <FollowupDiscussion postId={post._id} />
    </div>
  );
}
