"use client";

import { useState, useEffect } from "react";
import { useAccountContext } from "../../../../account/AccountContext";
import ContentItem from "./shared/ContentItem";
import { textareaClass, btnPrimary, btnSecondary, inputClass } from "../styles";
import { usePazzaStore } from "../../../../store/pazzaStore";
import { useParams } from "next/navigation";

type Props = { postId: string };

export default function FollowupDiscussion({ postId }: Props) {
  const { currentUser } = useAccountContext();
  const [newText, setNewText] = useState("");

  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";

  // followup handlers from store!
  const allFollowups = usePazzaStore((s) => s.followups);
  const followups = allFollowups.filter((f) => f.post === postId);
  const loadFollowups = usePazzaStore((s) => s.loadFollowups);
  const createFollowupRemote = usePazzaStore((s) => s.createFollowupRemote);
  const updateFollowupRemote = usePazzaStore((s) => s.updateFollowupRemote);
  const deleteFollowupRemote = usePazzaStore((s) => s.deleteFollowupRemote);
  const addReplyRemote = usePazzaStore((s) => s.addReplyRemote);
  const updateReplyRemote = usePazzaStore((s) => s.updateReplyRemote);
  const deleteReplyRemote = usePazzaStore((s) => s.deleteReplyRemote);

  useEffect(() => {
    loadFollowups(postId);
  }, [postId, loadFollowups]);

  const createFollowup = async () => {
    if (!currentUser || !newText.trim() || !courseId) return;
    await createFollowupRemote({
      post: postId,
      course: courseId,
      content: newText.trim(),
    });
    setNewText("");
  };

  const addReply = async (
    followupId: string,
    content: string,
    parentReply: string | null
  ) => {
    if (!currentUser || !content.trim()) return;
    await addReplyRemote(followupId, {
      content: content.trim(),
      parentReply,
    });
  };

  return (
    <section id="wd-pazza-fud" className="space-y-4">
      <h3 className="font-semibold">Follow-up Discussions</h3>

      <div className="space-y-2">
        <textarea
          className={textareaClass}
          rows={3}
          placeholder="Start a new followup discussion"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
        <button type="button" className={btnPrimary} onClick={createFollowup}>
          Start followup
        </button>
      </div>

      {followups.map((fu) => (
        <div
          key={fu._id}
          className="space-y-2 border-l-2 border-neutral-200 pl-3"
        >
          <ContentItem
            authorId={fu.author}
            authorLabel={fu.authorName ?? fu.author}
            timestamp={new Date(fu.createdAt).toLocaleString()}
            extraActions={
              <button
                type="button"
                className="border-0 bg-transparent text-sm text-neutral-600"
                onClick={() =>
                  updateFollowupRemote(fu._id, { resolved: !fu.resolved })
                }
              >
                {fu.resolved ? "Unresolved" : "Resolved"}
              </button>
            }
            text={fu.content}
            onSave={(nextText) =>
              updateFollowupRemote(fu._id, { content: nextText })
            }
            onDelete={() => deleteFollowupRemote(fu._id)}
          />

          {/* nested replies */}
          {fu.replies.map((r) => (
            <div key={r._id} className="ml-4">
              <ContentItem
                authorId={r.author}
                authorLabel={r.authorName ?? r.author}
                timestamp={new Date(r.createdAt).toLocaleString()}
                text={r.content}
                onSave={(nextText) =>
                  updateReplyRemote(fu._id, r._id, nextText)
                }
                onDelete={() => deleteReplyRemote(fu._id, r._id)}
              />
            </div>
          ))}

          <ReplyBox onSubmit={(text) => addReply(fu._id, text, null)} />
        </div>
      ))}
    </section>
  );
}

function ReplyBox({ onSubmit }: { onSubmit: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <div className="flex gap-2">
      <input
        className={inputClass}
        placeholder="Reply..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        type="button"
        className={btnSecondary}
        onClick={() => {
          onSubmit(text);
          setText("");
        }}
      >
        Reply
      </button>
    </div>
  );
}
