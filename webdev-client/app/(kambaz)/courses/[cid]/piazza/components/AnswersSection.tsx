"use client";

import { useState, useEffect } from "react";
import { useAccountContext } from "../../../../account/AccountContext";
import type { PazzaAnswer } from "../types";
import { isInstructor } from "../utils/permissions";
import ContentItem from "./shared/ContentItem";
import { sectionTitle, mutedText, textareaClass, btnPrimary } from "../styles";
import { usePazzaStore } from "../../../../store/pazzaStore";
import { useParams } from "next/navigation";

type Props = { postId: string };

export default function AnswersSection({ postId }: Props) {
  const { currentUser } = useAccountContext();
  const instructor = isInstructor(currentUser);

  // mock for now
  const [draft, setDraft] = useState("");

  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const allAnswers = usePazzaStore((s) => s.answers);
  const answers = allAnswers.filter((a) => a.post === postId);

  const loadAnswers = usePazzaStore((s) => s.loadAnswers);
  const createAnswerRemote = usePazzaStore((s) => s.createAnswerRemote);
  const updateAnswerRemote = usePazzaStore((s) => s.updateAnswerRemote);
  const deleteAnswerRemote = usePazzaStore((s) => s.deleteAnswerRemote);

  useEffect(() => {
    loadAnswers(postId);
  }, [postId, loadAnswers]);

  const studentAnswers = answers.filter((a) => a.authorRole === "STUDENT");
  const instructorAnswers = answers.filter((a) =>
    ["FACULTY", "TA", "ADMIN"].includes(a.authorRole)
  );

  const postAnswer = async () => {
    if (!draft.trim()) return;
    await createAnswerRemote({
      post: postId,
      course: courseId,
      content: draft.trim(),
    });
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
            onSave={(next) => updateAnswerRemote(a._id, next)}
            onDelete={() => deleteAnswerRemote(a._id)}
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
