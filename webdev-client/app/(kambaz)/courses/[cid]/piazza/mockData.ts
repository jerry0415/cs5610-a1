import type { PazzaFolder, PazzaPost } from "./types";

export const MOCK_FOLDERS: PazzaFolder[] = [
  { _id: "f1", name: "hw1", course: "RS101" },
  { _id: "f2", name: "hw2", course: "RS101" },
  { _id: "f3", name: "logistics", course: "RS101" },
  { _id: "f4", name: "office_hours", course: "RS101" },
  { _id: "f5", name: "other", course: "RS101" },
];

export const MOCK_POSTS: PazzaPost[] = [
  {
    _id: "p1",
    course: "RS101",
    type: "QUESTION",
    summary: "When is hw1 due?",
    details:
      "I can't find the due date on the syllabus. Is it Friday or Sunday? Also wondering about late policy.",
    folders: ["f1"],
    author: "123",
    authorRole: "STUDENT",
    createdAt: "2026-03-03T18:00:00.000Z",
  },
  {
    _id: "p2",
    course: "RS101",
    type: "NOTE",
    summary: "Office hours moved",
    details:
      "Thursday office hours will be on Zoom this week. Link is in the calendar.",
    folders: ["f4", "f3"],
    author: "234",
    authorRole: "FACULTY",
    createdAt: "2026-03-02T15:30:00.000Z",
  },
  {
    _id: "p3",
    course: "RS101",
    type: "QUESTION",
    summary: "Clarification on logistics",
    details: "Do we need to submit a PDF or is a GitHub link enough?",
    folders: ["f3"],
    author: "123",
    authorRole: "STUDENT",
    createdAt: "2026-03-01T10:00:00.000Z",
  },
];
