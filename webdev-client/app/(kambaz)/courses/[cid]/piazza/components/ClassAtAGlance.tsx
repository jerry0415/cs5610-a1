"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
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
  const answers = usePazzaStore((s) => s.answers);
  const loadAnswersForCourse = usePazzaStore((s) => s.loadAnswersForCourse);

  useEffect(() => {
    if (!courseId) return;
    client
      .findUsersForCourse(courseId)
      .then((users: { role?: string }[]) => {
        const students = users.filter(
          (u) => u.role === "STUDENT" || u.role === "USER"
        );
        setStudentsEnrolled(students.length);
      })
      .catch(() => setStudentsEnrolled(0));
  }, [courseId]);

  useEffect(() => {
    if (!courseId) return;
    loadAnswersForCourse(courseId);
  }, [courseId, loadAnswersForCourse]);

  const coursePosts = posts.filter((p) => p.course === courseId);
  const courseAnswers = answers.filter((a) => a.course === courseId);

  const stats = computeGlanceStats(
    coursePosts,
    courseAnswers,
    currentUser?._id,
    studentsEnrolled
  );

  return (
    <div
      id="wd-pazza-cgs"
      className="max-w-md space-y-2 text-sm text-neutral-800"
    >
      <h3 className="font-semibold mt-4">Class at a Glance</h3>
      <p>
        <span className="font-bold">{stats.unread}</span> unread post(s)
      </p>
      <p>
        {" "}
        <span className="font-bold">{stats.unanswered}</span> unanswered post(s)
      </p>
      <p>
        {" "}
        <span className="font-bold">{stats.totalPosts}</span> total post(s)
      </p>
      <p>
        {" "}
        <span className="font-bold">{stats.instructorResponses}</span>{" "}
        instructor response(s)
      </p>
      <p>
        {" "}
        <span className="font-bold">{stats.studentResponses}</span> student
        response(s){" "}
      </p>
      <p>
        {" "}
        <span className="font-bold">{stats.studentsEnrolled}</span> student(s)
        enrolled{" "}
      </p>
    </div>
  );
}
