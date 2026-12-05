"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import { MOCK_ANSWERS } from "../mockData";
import { computeGlanceStats } from "../utils/statsUtils";
import * as client from "../../../client";
import { sectionTitle } from "../styles";
import { usePazzaStore } from "../../../../store/pazzaStore";

export default function ClassAtAGlance() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const { currentUser } = useAccountContext();
  const [studentsEnrolled, setStudentsEnrolled] = useState(0);
  const posts = usePazzaStore((s) => s.posts);

  useEffect(() => {
    if (!courseId) return;
    client
      .findUsersForCourse(courseId)
      .then((users: { role?: string }[]) => {
        // count students enrolled in the course
        const students = users.filter(
          (u) => u.role === "STUDENT" || u.role === "USER"
        );
        setStudentsEnrolled(students.length);
      })
      .catch(() => setStudentsEnrolled(0));
  }, [courseId]);

  const postIds = new Set(posts.map((p) => p._id));
  const answers = MOCK_ANSWERS.filter((a) => postIds.has(a.post));

  const stats = computeGlanceStats(
    posts,
    answers,
    currentUser?._id,
    studentsEnrolled
  );

  return (
    <div
      id="wd-pazza-cgs"
      className="max-w-md space-y-2 text-sm text-neutral-800"
    >
      <h3 className={sectionTitle}>Class at a Glance</h3>
      <p>{stats.unread} unread post(s)</p>
      <p>{stats.unanswered} unanswered post(s)</p>
      <p>
        {stats.totalPosts} total post{stats.totalPosts === 1 ? "" : "s"}
      </p>
      <p>
        {stats.instructorResponses} instructor response
        {stats.instructorResponses === 1 ? "" : "s"}
      </p>
      <p>
        {stats.studentResponses} student response
        {stats.studentResponses === 1 ? "" : "s"}
      </p>
      <p>
        {stats.studentsEnrolled} student
        {stats.studentsEnrolled === 1 ? "" : "s"} enrolled
      </p>
    </div>
  );
}
