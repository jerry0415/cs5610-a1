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
  author: string;
  authorRole: "STUDENT" | "FACULTY" | "TA" | "ADMIN";
  createdAt: string;
};
