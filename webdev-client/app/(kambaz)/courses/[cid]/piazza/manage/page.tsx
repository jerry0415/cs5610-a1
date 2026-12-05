"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import { isInstructor } from "../utils/permissions";
import ManageFolders from "../components/ManageFolders";
import { usePazzaStore } from "../../../../store/pazzaStore";

export default function ManageClassPage() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const folders = usePazzaStore((s) => s.folders);
  const loadFolders = usePazzaStore((s) => s.loadFolders);

  const allowManage = isInstructor(currentUser) || true; // TODO: remove ||

  // Data loading here! Call the API through the store
  useEffect(() => {
    if (courseId) loadFolders(courseId);
  }, [courseId, loadFolders]);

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

  return (
    <div id="wd-pazza-mcs" className="space-y-4">
      <ManageFolders folders={folders} courseId={courseId} />
    </div>
  );
}
