"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import { isInstructor } from "../utils/permissions";
import ManageFolders from "../components/ManageFolders";
import { MOCK_FOLDERS } from "../mockData";
import type { PazzaFolder } from "../types";

type ManageTab = "folders"; // only required tab for now

export default function ManageClassPage() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const [tab, setTab] = useState<ManageTab>("folders");
  const [folders, setFolders] = useState<PazzaFolder[]>(() =>
    MOCK_FOLDERS.filter((f) => f.course === courseId)
  );

  const allowManage = isInstructor(currentUser) || true; // TODO: remove ||

  useEffect(() => {
    if (!allowManage) {
      router.replace(`/courses/${courseId}/piazza`);
    }
  }, [allowManage, courseId, router]);
  if (!allowManage) {
    return (
      <p className="text-sm text-neutral-500">Instructors only. Redirecting…</p>
    );
  }

  const tabClass = (active: boolean) =>
    `border-0 bg-transparent px-3 py-2 text-sm ${
      active
        ? "border-b-2 border-blue-600 font-semibold text-blue-700"
        : "text-neutral-600"
    }`;

  return (
    <div id="wd-pazza-mcs" className="space-y-4">
      {tab === "folders" && (
        <ManageFolders
          folders={folders}
          onChange={setFolders}
          courseId={courseId}
        />
      )}
    </div>
  );
}
