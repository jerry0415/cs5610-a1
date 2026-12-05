"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useCoursesStore } from "../../../store/coursesStore";
import { useAccountContext } from "../../../account/AccountContext";
import { isInstructor } from "./utils/permissions";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { tabClass, tabActive } from "./styles";
import { usePazzaStore } from "../../../store/pazzaStore";

// for rich text editing
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

export default function PazzaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((s) => s.courses);
  const course = courses.find((c) => c._id === courseId);
  const { currentUser } = useAccountContext();
  const base = `/courses/${courseId}/piazza`;
  const router = useRouter();

  const pathname = usePathname() ?? "";
  const isManage = pathname.startsWith(`${base}/manage`);
  const loadFolders = usePazzaStore((s) => s.loadFolders);
  const loadPosts = usePazzaStore((s) => s.loadPosts);

  const instructor = isInstructor(currentUser);

  // Data loading here! Call the API through the store
  useEffect(() => {
    if (!courseId) return;
    loadFolders(courseId);
    loadPosts(courseId);
  }, [courseId, loadFolders, loadPosts]);

  // I'm adding a login guard here so that enrollment data is used
  useEffect(() => {
    if (!currentUser) {
      router.replace("/account/signin");
    }
  }, [currentUser, router]);
  if (!currentUser) {
    return (
      <p className="p-3 text-sm text-neutral-500">Redirecting to sign in…</p>
    );
  }

  return (
    <div id="wd-pazza" className="flex min-h-0 flex-col">
      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-4 border-b border-neutral-300 bg-white px-2 py-2">
        <Link
          href={base}
          className="text-xl font-bold text-blue-700 no-underline"
        >
          pazza
        </Link>
        <span className="font-medium">
          {course?.name ?? course?.number ?? courseId}
        </span>
        <nav className="flex gap-4 text-sm pl-10">
          <Link
            href={base}
            className={`${tabClass} ${!isManage ? tabActive : ""}`}
          >
            Q&A
          </Link>
          {instructor ? (
            <Link
              href={`${base}/manage`}
              className={`${tabClass} ${isManage ? tabActive : ""}`}
            >
              Manage Class
            </Link>
          ) : null}
        </nav>
        <span className="ml-auto text-sm font-bold">
          <span className="ml-auto flex flex-col items-end leading-tight">
            <span className="text-sm font-bold">
              {`${currentUser.firstName ?? ""} ${currentUser.lastName ?? ""}`.trim() ||
                currentUser.username}
            </span>
            <span className="text-xs font-normal text-neutral-500">
              {instructor ? "Instructor" : "Student"}
            </span>
          </span>
        </span>
      </header>

      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}
