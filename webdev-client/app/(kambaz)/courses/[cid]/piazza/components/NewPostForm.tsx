"use client";

import { useState, useEffect } from "react";
import { inputFull, errorText, btnPrimary, btnSecondary } from "../styles";
import dynamic from "next/dynamic";
import type { PazzaPost } from "../types";
import { usePazzaStore } from "../../../../store/pazzaStore";
import { useAccountContext } from "../../../../account/AccountContext";
import * as coursesClient from "../../../client";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });
import { useParams } from "next/navigation";

type CourseUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  role?: string;
};

type Props = {
  onCancel: () => void;
  onCreated: (postId: string) => void;
  onUpdated: (postId: string) => void;
  initialPost?: PazzaPost; // for edit
};

// track inline form errors
type FormErrors = {
  summary?: string;
  details?: string;
  folders?: string;
  visibleTo?: string;
};

export default function NewPostForm({
  initialPost,
  onCancel,
  onCreated,
  onUpdated,
}: Props) {
  const createPost = usePazzaStore((s) => s.createPost);
  const updatePostRemote = usePazzaStore((s) => s.updatePostRemote);

  const folders = usePazzaStore((s) => s.folders);
  const isEdit = Boolean(initialPost);
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";

  // seed from initialPost to support edit
  const [type, setType] = useState<"QUESTION" | "NOTE">(
    initialPost?.type ?? "QUESTION"
  );
  const [visibility, setVisibility] = useState<"EVERYONE" | "SELECTED">(
    initialPost?.visibility ?? "EVERYONE"
  );
  const [selectedFolderIds, setSelectedFolderIds] = useState<string[]>(
    initialPost?.folders ?? []
  );
  const [summary, setSummary] = useState(initialPost?.summary ?? "");
  const [details, setDetails] = useState(initialPost?.details ?? "");
  const [errors, setErrors] = useState<FormErrors>({});

  const [visibleTo, setVisibleTo] = useState<string[]>(
    initialPost?.visibleTo ?? []
  );
  const [courseUsers, setCourseUsers] = useState<CourseUser[]>([]);
  const { currentUser } = useAccountContext();

  // get all users for the course
  useEffect(() => {
    if (!courseId) return;
    coursesClient
      .findUsersForCourse(courseId)
      .then((users: CourseUser[]) => {
        // usually exclude self (author always sees their post)
        setCourseUsers(users.filter((u) => u._id !== currentUser?._id));
      })
      .catch(() => setCourseUsers([]));
  }, [courseId, currentUser?._id]);

  const toggleFolder = (id: string) => {
    setSelectedFolderIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
    // set any folder will clear the folder error if any
    setErrors((prev) => ({ ...prev, folders: undefined }));
  };

  const toggleVisibleTo = (id: string) => {
    setVisibleTo((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setErrors((prev) => ({ ...prev, visibleTo: undefined }));
  };

  const submit = async () => {
    const err: FormErrors = {};
    if (selectedFolderIds.length === 0) {
      err.folders = "Select at least one folder";
    }
    if (!summary.trim()) {
      err.summary = "Summary is required";
    }
    if (!details.trim()) {
      err.details = "Details is required";
    }
    if (visibility === "SELECTED" && visibleTo.length === 0) {
      err.visibleTo = "Select at least one recipient";
    }

    setErrors(err);
    // if there are any errors, block submission
    if (Object.keys(err).length > 0) return;
    console.log("visibleTo", visibility === "SELECTED" ? visibleTo : []);

    if (isEdit && initialPost) {
      await updatePostRemote(initialPost._id, {
        type,
        summary,
        details,
        folders: selectedFolderIds,
        visibility,
        visibleTo: visibility === "SELECTED" ? visibleTo : [],
      });
      onUpdated(initialPost._id);
    } else {
      const created = await createPost({
        type,
        summary,
        course: courseId,
        details,
        folders: selectedFolderIds,
        visibility,
        visibleTo: visibility === "SELECTED" ? visibleTo : [],
      });
      onCreated(created._id);
    }
  };

  return (
    <div id="wd-pazza-nps" className="max-w-2xl space-y-4">
      <h3 className="font-semibold">{isEdit ? "Edit Post" : "New Post"}</h3>
      <div className="flex gap-4 text-sm">
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="post-type"
            checked={type === "QUESTION"}
            onChange={() => setType("QUESTION")}
          />
          Question
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="post-type"
            checked={type === "NOTE"}
            onChange={() => setType("NOTE")}
          />
          Note
        </label>
      </div>

      <div>
        <p className="mb-1 text-sm font-medium">Post To</p>
        <label className="mr-4 text-sm">
          <input
            type="radio"
            checked={visibility === "EVERYONE"}
            onChange={() => setVisibility("EVERYONE")}
          />{" "}
          Entire Class
        </label>
        <label className="text-sm">
          <input
            type="radio"
            checked={visibility === "SELECTED"}
            onChange={() => setVisibility("SELECTED")}
          />{" "}
          Individual Students/Instructors
        </label>
        {visibility === "SELECTED" && (
          <div className="mt-2 space-y-1 rounded border border-neutral-200 p-2">
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={visibleTo.includes("INSTRUCTORS")}
                onChange={() => toggleVisibleTo("INSTRUCTORS")}
              />
              All Instructors
            </label>
            <hr className="border-neutral-200" />
            {/* one checkbox for each user */}
            {courseUsers.map((u) => {
              const label =
                `${u.firstName ?? ""} ${u.lastName ?? ""}`.trim() || u._id;
              return (
                <label key={u._id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={visibleTo.includes(u._id)}
                    onChange={() => toggleVisibleTo(u._id)}
                  />
                  <span>{label}</span>
                  <span className="text-xs text-neutral-400">{u.role}</span>
                </label>
              );
            })}
            {errors.visibleTo && (
              <p className={errorText}>{errors.visibleTo}</p>
            )}
          </div>
        )}
      </div>

      <div>
        <p className="mb-1 text-sm font-medium">Folders (at least one)</p>
        <div className="flex flex-wrap gap-2">
          {folders.map((f) => (
            <label key={f._id} className="text-sm">
              <input
                type="checkbox"
                checked={selectedFolderIds.includes(f._id)}
                onChange={() => toggleFolder(f._id)}
              />{" "}
              {f.name}
            </label>
          ))}
        </div>
        {errors.folders && (
          <p className="mt-1 text-sm text-red-600">{errors.folders}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Summary</label>
        <input
          className={inputFull}
          maxLength={100}
          value={summary}
          onChange={(e) => {
            setSummary(e.target.value);
            setErrors((prev) => ({ ...prev, summary: undefined }));
          }}
          placeholder="Short title (max 100)"
        />
        {errors.summary && (
          <p className="mt-1 text-sm text-red-600">{errors.summary}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Details</label>
        <MDEditor
          value={details}
          onChange={(v) => {
            setDetails(v ?? "");
            setErrors((prev) => ({ ...prev, details: undefined }));
          }}
          height={280}
        />
        {errors.details && <p className={errorText}>{errors.details}</p>}
      </div>

      <div className="flex gap-2">
        <button type="button" onClick={submit} className={btnPrimary}>
          {isEdit
            ? "Save Changes"
            : type === "QUESTION"
              ? "Post My Question"
              : "Post My Note"}
        </button>
        <button type="button" onClick={onCancel} className={btnSecondary}>
          Cancel
        </button>
      </div>
    </div>
  );
}
