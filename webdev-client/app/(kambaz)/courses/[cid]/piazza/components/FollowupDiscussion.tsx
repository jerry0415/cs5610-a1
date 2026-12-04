"use client";

import { useState } from "react";
import { useAccountContext } from "../../../../account/AccountContext";
import type { PazzaFollowup, PazzaReply } from "../types";
import ContentItem from "./shared/ContentItem";
import { textareaClass, btnPrimary, btnSecondary, inputClass } from "../styles";

type Props = { postId: string };

export default function FollowupDiscussion({ postId }: Props) {
  const { currentUser } = useAccountContext();
  const [followups, setFollowups] = useState<PazzaFollowup[]>([]);
  const [newText, setNewText] = useState("");

  const createFollowup = () => {
    if (!currentUser || !newText.trim()) return;
    setFollowups((prev) => [
      ...prev,
      {
        _id: `fu-${Date.now()}`,
        post: postId,
        content: newText.trim(),
        author: currentUser._id,
        authorName: `${currentUser.firstName} ${currentUser.lastName}`.trim(),
        resolved: false, // default to unresolved
        createdAt: new Date().toISOString(),
        replies: [],
      },
    ]);
    setNewText("");
  };

  const addReply = (
    followupId: string,
    content: string,
    parentReply: string | null
  ) => {
    if (!currentUser || !content.trim()) return;
    const reply: PazzaReply = {
      _id: `r-${crypto.randomUUID()}`, // use UUID for reply id, using date.now() is not allowed because react complains about impure functions
      author: currentUser._id,
      authorName: `${currentUser.firstName} ${currentUser.lastName}`.trim(),
      content: content.trim(),
      parentReply,
      createdAt: new Date().toISOString(),
    };
    setFollowups((prev) =>
      prev.map((fu) =>
        fu._id === followupId ? { ...fu, replies: [...fu.replies, reply] } : fu
      )
    );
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
                  setFollowups((prev) =>
                    prev.map((x) =>
                      x._id === fu._id ? { ...x, resolved: !x.resolved } : x
                    )
                  )
                }
              >
                {fu.resolved ? "Unresolved" : "Resolved"}
              </button>
            }
            text={fu.content}
            onSave={(nextText) => {
              setFollowups((prev) =>
                prev.map((x) =>
                  x._id === fu._id ? { ...x, content: nextText } : x
                )
              );
            }}
            onDelete={() =>
              setFollowups((prev) => prev.filter((x) => x._id !== fu._id))
            }
          />

          {/* nested replies */}
          {fu.replies.map((r) => (
            <div key={r._id} className="ml-4">
              <ContentItem
                authorId={r.author}
                authorLabel={r.authorName ?? r.author}
                timestamp={new Date(r.createdAt).toLocaleString()}
                text={r.content}
                onSave={(nextText) => {
                  setFollowups((prev) =>
                    prev.map((x) =>
                      x._id === r._id ? { ...x, content: nextText } : x
                    )
                  );
                }}
                onDelete={() => {}}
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
