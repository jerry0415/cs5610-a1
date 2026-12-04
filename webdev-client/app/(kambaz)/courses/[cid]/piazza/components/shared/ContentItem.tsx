"use client";

import { ReactNode, useState } from "react";
import { useAccountContext } from "../../../../../account/AccountContext";
import { canManageContent } from "../../utils/permissions";
import {
  btnLink,
  btnGhost,
  textareaClass,
  btnPrimary,
  btnSecondary,
} from "../../styles";
import { useEffect, useRef } from "react";

type Props = {
  authorId: string;
  authorLabel: string;
  timestamp?: string;
  title?: string; // post summary
  subtitle?: string;
  text: string; // main body text
  extraActions?: ReactNode;
  onSave?: (nextText: string) => void;
  onDelete?: () => void;
};

// shared component for answer, follow-up, and reply content items
export default function ContentItem({
  authorId,
  authorLabel,
  timestamp,
  title,
  subtitle,
  text,
  extraActions,
  onSave,
  onDelete,
}: Props) {
  const { currentUser } = useAccountContext();
  const canManage = canManageContent(currentUser, authorId);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // support inline editing
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(text);

  // this is to ensure the menu is closed when clicking outside
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [menuOpen]);

  const startEdit = () => {
    setMenuOpen(false);
    setDraft(text);
    setEditing(true);
  };
  const cancelEdit = () => {
    setDraft(text);
    setEditing(false);
  };
  const saveEdit = () => {
    const next = draft.trim();
    if (!next) return;
    onSave?.(next);
    setEditing(false);
  };

  return (
    <div className="rounded-lg border border-neutral-200 p-3">
      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          {title ? <h2 className="text-xl font-bold">{title}</h2> : null}
          {subtitle ? (
            <p className="text-xs text-neutral-500">{subtitle}</p>
          ) : null}
          <div className="text-sm text-neutral-600">
            <span>{authorLabel}</span>
            {timestamp ? (
              <span className="text-neutral-400"> · {timestamp}</span>
            ) : null}
          </div>
        </div>

        {canManage && !editing ? (
          <div className="relative flex items-center gap-2">
            {extraActions}
            {onSave ? (
              <button
                type="button"
                className={`${btnLink} inline-flex h-8 items-center`}
                onClick={startEdit}
              >
                Edit
              </button>
            ) : null}
            <div className="relative flex items-center" ref={menuRef}>
              <button
                type="button"
                className={`${btnGhost} inline-flex h-8 items-center`}
                onClick={() => setMenuOpen((o) => !o)}
              >
                Actions ▾
              </button>
              {menuOpen ? (
                <div className="absolute right-0 top-full z-10 mt-1 w-28 rounded border bg-white py-1 text-sm shadow">
                  {onSave ? (
                    <button
                      type="button"
                      className="block w-full border-0 bg-transparent px-3 py-1 text-left hover:bg-neutral-50"
                      onClick={startEdit}
                    >
                      Edit
                    </button>
                  ) : null}
                  {onDelete ? (
                    <button
                      type="button"
                      className="block w-full border-0 bg-transparent px-3 py-1 text-left text-red-600 hover:bg-neutral-50"
                      onClick={() => {
                        setMenuOpen(false);
                        onDelete();
                      }}
                    >
                      Delete
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
      {editing ? (
        <div className="space-y-2">
          <textarea
            className={textareaClass}
            rows={4}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="flex gap-2">
            <button type="button" className={btnPrimary} onClick={saveEdit}>
              Save
            </button>
            <button type="button" className={btnSecondary} onClick={cancelEdit}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="whitespace-pre-wrap text-sm text-neutral-900">
          {text}
        </div>
      )}
    </div>
  );
}
