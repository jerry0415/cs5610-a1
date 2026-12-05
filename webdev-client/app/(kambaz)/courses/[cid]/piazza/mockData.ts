// import type {} from // PazzaFolder,
// // PazzaPost,
// // PazzaAnswer,
// // PazzaFollowup,
// "./types";

// export const MOCK_FOLDERS: PazzaFolder[] = [
//   { _id: "f1", name: "hw1", course: "RS101" },
//   { _id: "f2", name: "hw2", course: "RS101" },
//   { _id: "f3", name: "logistics", course: "RS101" },
//   { _id: "f4", name: "office_hours", course: "RS101" },
//   { _id: "f5", name: "other", course: "RS101" },
// ];

// export const MOCK_POSTS: PazzaPost[] = [
//   {
//     _id: "p1",
//     course: "RS101",
//     type: "QUESTION",
//     summary: "When is hw1 due?",
//     details:
//       "I can't find the due date on the syllabus. Is it Friday or Sunday? Also wondering about late policy.",
//     folders: ["f1"],
//     author: "123", // iron_man — Tony Stark
//     authorRole: "STUDENT",
//     createdAt: "2026-03-03T18:00:00.000Z",
//     views: 3,
//     viewers: ["234", "345", "678"], // iron_man (123) has NOT viewed → unread for him
//   },
//   {
//     _id: "p2",
//     course: "RS101",
//     type: "NOTE",
//     summary: "Office hours moved",
//     details:
//       "Thursday office hours will be on Zoom this week. Link is in the calendar.",
//     folders: ["f4", "f3"],
//     author: "678", // faculty — Nick Fury
//     authorRole: "FACULTY",
//     createdAt: "2026-03-02T15:30:00.000Z",
//     views: 2,
//     viewers: ["123", "234"], // iron_man has viewed
//   },
//   {
//     _id: "p3",
//     course: "RS101",
//     type: "QUESTION",
//     summary: "Clarification on logistics",
//     details: "Do we need to submit a PDF or is a GitHub link enough?",
//     folders: ["f3"],
//     author: "123", // iron_man
//     authorRole: "STUDENT",
//     createdAt: "2026-03-01T10:00:00.000Z",
//     views: 0,
//     viewers: [], // nobody viewed → unread for everyone
//   },
// ];

// Separate from posts — filter by post id in AnswersSection
// export const MOCK_ANSWERS: PazzaAnswer[] = [
//   {
//     _id: "a1",
//     post: "p1",
//     content: "I think it's Sunday 11:59pm based on the calendar.",
//     author: "234",
//     authorName: "Bruce Wayne",
//     authorRole: "STUDENT",
//     createdAt: "2026-03-03T19:00:00.000Z",
//   },
//   {
//     _id: "a2",
//     post: "p1",
//     content: "HW1 is due Friday at 11:59pm. Late submissions lose 10% per day.",
//     author: "678",
//     authorName: "Nick Fury",
//     authorRole: "FACULTY",
//     createdAt: "2026-03-03T20:15:00.000Z",
//   },
// ];

// Separate from posts — replies nested on each follow-up
// export const MOCK_FOLLOWUPS: PazzaFollowup[] = [
//   {
//     _id: "fu1",
//     post: "p1",
//     content: "Does the late policy apply to the grace period too?",
//     author: "123",
//     authorName: "Tony Stark",
//     resolved: false,
//     createdAt: "2026-03-03T21:00:00.000Z",
//     replies: [
//       {
//         _id: "r1",
//         author: "678",
//         authorName: "Nick Fury",
//         content:
//           "No — grace period is separate. After that, late policy kicks in.",
//         parentReply: null,
//         createdAt: "2026-03-03T21:30:00.000Z",
//       },
//       {
//         _id: "r2",
//         author: "123",
//         authorName: "Tony Stark",
//         content: "Got it, thanks!",
//         parentReply: "r1", // reply-to-reply
//         createdAt: "2026-03-03T21:45:00.000Z",
//       },
//     ],
//   },
// ];
