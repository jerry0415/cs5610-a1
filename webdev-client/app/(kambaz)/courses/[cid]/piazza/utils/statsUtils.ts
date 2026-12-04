import type { PazzaAnswer, PazzaAuthorRole, PazzaPost } from "../types";

const INSTRUCTOR_ROLES: PazzaAuthorRole[] = ["FACULTY", "TA", "ADMIN"];

export type GlanceStats = {
  // number of posts that have not been viewed by the current user
  unread: number;
  // number of posts that have not been answered by an instructor
  unanswered: number;
  totalPosts: number;
  instructorResponses: number;
  studentResponses: number;
  studentsEnrolled: number;
};

export function computeGlanceStats(
  posts: PazzaPost[],
  answers: PazzaAnswer[],
  currentUserId: string | undefined,
  studentsEnrolled: number
): GlanceStats {
  // get posts which are not viewed by the current user
  const unread = currentUserId
    ? posts.filter((p) => !p.viewers.includes(currentUserId)).length
    : 0;

  // get posts which are questions and have not been answered
  const unanswered = posts.filter((p) => {
    if (p.type !== "QUESTION") return false;
    return !answers.some((a) => a.post === p._id);
  }).length;

  const instructorResponses = answers.filter((a) =>
    INSTRUCTOR_ROLES.includes(a.authorRole)
  ).length;

  const studentResponses = answers.filter(
    (a) => a.authorRole === "STUDENT"
  ).length;

  return {
    unread,
    unanswered,
    totalPosts: posts.length,
    instructorResponses,
    studentResponses,
    studentsEnrolled,
  };
}
