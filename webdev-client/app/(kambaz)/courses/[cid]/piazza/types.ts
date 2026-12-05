export type PazzaFolder = {
  _id: string;
  name: string;
  course: string;
};

export type PazzaPost = {
  _id: string;
  course: string;
  type: "QUESTION" | "NOTE";
  summary: string;
  details: string;
  folders: string[];
  visibility: "EVERYONE" | "SELECTED";
  visibleTo: string[];
  author: string;
  authorRole: "STUDENT" | "FACULTY" | "TA" | "ADMIN";
  createdAt: string;
  updatedAt?: string;
  viewers: string[];
};
export type PazzaAuthorRole = "STUDENT" | "FACULTY" | "TA" | "ADMIN";

/** Shared fields for answer / follow-up / reply body content */
export type PazzaContentBase = {
  _id: string;
  author: string;
  authorName?: string;
  content: string;
  createdAt: string;
};

// answer targeting a post
export type PazzaAnswer = PazzaContentBase & {
  post: string;
  course: string;
  authorRole: PazzaAuthorRole;
};

// reply targeting a follow-up
export type PazzaReply = PazzaContentBase & {
  parentReply: string | null;
};

// follow-up targeting a post
export type PazzaFollowup = PazzaContentBase & {
  post: string;
  course: string;
  resolved: boolean;
  replies: PazzaReply[];
};
