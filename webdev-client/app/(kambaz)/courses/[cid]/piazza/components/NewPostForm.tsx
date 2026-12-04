"use client";

import { useState } from "react";
import type { PazzaFolder } from "../types";

type Props = {
  folders: PazzaFolder[];
  onCancel: () => void;
  onCreated: (postId: string) => void;
};

// track inline form errors
type FormErrors = {
  folders?: string;
  summary?: string;
  details?: string;
};

export default function NewPostForm({ folders, onCancel, onCreated }: Props) {
  const [type, setType] = useState<"QUESTION" | "NOTE">("QUESTION");
  const [visibility, setVisibility] = useState<"EVERYONE" | "SELECTED">(
    "EVERYONE"
  );
  const [selectedFolderIds, setSelectedFolderIds] = useState<string[]>([]);
  const [summary, setSummary] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const toggleFolder = (id: string) => {
    setSelectedFolderIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
    // set any folder will clear the folder error if any
    setErrors((prev) => ({ ...prev, folders: undefined }));
  };

  const submit = () => {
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
    setErrors(err);
    // if there are any errors, block submission
    if (Object.keys(err).length > 0) return;

    onCreated("create mock");
  };

  return (
    <div id="wd-pazza-nps" className="max-w-2xl space-y-4">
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
          <p className="mt-2 text-sm text-neutral-500">
            User picker placeholder
          </p>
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
          className="mt-1 w-full rounded border px-2 py-1 text-sm"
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
        <textarea
          className="mt-1 w-full rounded border px-2 py-1 text-sm"
          rows={8}
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
            setErrors((prev) => ({ ...prev, details: undefined }));
          }}
          placeholder="Write your question or note..."
        />
        {errors.details && (
          <p className="mt-1 text-sm text-red-600">{errors.details}</p>
        )}
        RTE here
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={submit}
          className="rounded bg-blue-600 px-3 py-2 text-sm text-white"
        >
          {type === "QUESTION" ? "Post My Question" : "Post My Note"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border px-3 py-2 text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
