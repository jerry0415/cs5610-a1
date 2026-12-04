"use client";

import { useState } from "react";
import { useAccountContext } from "../../../../account/AccountContext";
import type { PazzaAnswer } from "../types";
import { isInstructor } from "../utils/permissions";
import ContentItem from "./shared/ContentItem";
import type { PazzaAuthorRole } from "../types";
import { sectionTitle, mutedText, textareaClass, btnPrimary } from "../styles";

type Props = { postId: string };

export default function AnswersSection({ postId }: Props) {
  const { currentUser } = useAccountContext();
  const instructor = isInstructor(currentUser);

  // mock for now
  const [answers, setAnswers] = useState<PazzaAnswer[]>([]);
  const [draft, setDraft] = useState("");

  const studentAnswers = answers.filter((a) => a.authorRole === "STUDENT");
  const instructorAnswers = answers.filter((a) =>
    ["FACULTY", "TA", "ADMIN"].includes(a.authorRole)
  );

  // user in kambaz is just a student
  const toPazzaAuthorRole = (role: string): PazzaAuthorRole => {
    if (role === "FACULTY" || role === "TA" || role === "ADMIN") return role;
    return "STUDENT";
  };

  const postAnswer = () => {
    if (!currentUser || !draft.trim()) return;
    setAnswers((prev) => [
      ...prev,
      {
        _id: `a-${Date.now()}`,
        post: postId,
        content: draft.trim(),
        author: currentUser._id,
        authorName: `${currentUser.firstName} ${currentUser.lastName}`.trim(),
        authorRole: toPazzaAuthorRole(currentUser.role),
        createdAt: new Date().toISOString(),
      },
    ]);
    setDraft("");
  };

  const renderList = (title: string, list: PazzaAnswer[]) => (
    <section className="space-y-2">
      <h3 className={sectionTitle}>{title}</h3>
      {list.length === 0 ? (
        <p className={mutedText}>No answers yet</p>
      ) : (
        list.map((a) => (
          <ContentItem
            key={a._id}
            authorId={a.author}
            authorLabel={a.authorName ?? a.author}
            timestamp={new Date(a.createdAt).toLocaleString()}
            text={a.content}
            onSave={(nextText) => {
              setAnswers((prev) =>
                prev.map((x) =>
                  x._id === a._id ? { ...x, content: nextText } : x
                )
              );
            }}
            onDelete={() =>
              setAnswers((prev) => prev.filter((x) => x._id !== a._id))
            }
          />
        ))
      )}
    </section>
  );

  return (
    <div id="wd-pazza-answers" className="space-y-6">
      {renderList("Student's Answers", studentAnswers)}
      {/* student can only post answers if they are not an instructor */}
      {!instructor && (
        <div className="space-y-2">
          <textarea
            className={textareaClass}
            rows={4}
            placeholder="Post a student answer..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
        </div>
      )}

      {renderList("Instructor's Answers", instructorAnswers)}
      {instructor && (
        <div className="space-y-2">
          <textarea
            className="w-full rounded border px-2 py-1 text-sm"
            rows={4}
            placeholder="Post an instructor answer..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
        </div>
      )}

      <button type="button" className={btnPrimary} onClick={postAnswer}>
        Post Answer
      </button>
    </div>
  );
}
