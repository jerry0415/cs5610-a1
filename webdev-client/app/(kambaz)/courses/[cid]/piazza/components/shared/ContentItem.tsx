"use client";

import { ReactNode, useState } from "react";
import { useAccountContext } from "../../../../../account/AccountContext";
import { canManageContent } from "../../utils/permissions";

type Props = {
  body: ReactNode;
  authorId: string;
  authorLabel: string;
  timestamp?: string;
  meta?: ReactNode;
  extraActions?: ReactNode;
  onEdit?: () => void;
  onDelete?: () => void;
};

// shared component for answer, follow-up, and reply content items
export default function ContentItem({
  body,
  authorId,
  authorLabel,
  timestamp,
  meta,
  extraActions,
  onEdit,
  onDelete,
}: Props) {
  const { currentUser } = useAccountContext();
  const canManage = canManageContent(currentUser, authorId);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="rounded-lg border border-neutral-200 p-3">
      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          {meta}
          <div className="text-sm text-neutral-600">
            <span>{authorLabel}</span>
            {timestamp ? (
              <span className="text-neutral-400"> · {timestamp}</span>
            ) : null}
          </div>
        </div>

        {canManage ? (
          <div className="relative flex items-center gap-2">
            {extraActions}
            {onEdit ? (
              <button
                type="button"
                className="border-0 bg-transparent text-sm text-blue-700"
                onClick={onEdit}
              >
                Edit
              </button>
            ) : null}
            <div className="relative">
              <button
                type="button"
                className="border-0 bg-transparent text-sm"
                onClick={() => setMenuOpen((o) => !o)}
              >
                Actions ▾
              </button>
              {menuOpen ? (
                <div className="absolute right-0 z-10 mt-1 w-28 rounded border bg-white py-1 text-sm shadow">
                  <button
                    type="button"
                    className="block w-full border-0 bg-transparent px-3 py-1 text-left hover:bg-neutral-50"
                    onClick={() => {
                      setMenuOpen(false);
                      onEdit?.();
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="block w-full border-0 bg-transparent px-3 py-1 text-left text-red-600 hover:bg-neutral-50"
                    onClick={() => {
                      setMenuOpen(false);
                      onDelete?.();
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

      <div className="text-sm text-neutral-900">{body}</div>
    </div>
  );
}
