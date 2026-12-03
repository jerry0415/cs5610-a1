"use client";

import { create } from "zustand";

export type Assignment = {
  _id: string;
  title: string;
  description: string;
  points: number;
  due: string;
  available: string;
  course: string;
};

const emptyAssignment: Assignment = {
  _id: "0",
  title: "New Assignment",
  description: "New Assignment Description",
  points: 100,
  due: "2024-05-13",
  available: "2024-05-06",
  course: "",
};

type AssignmentsStore = {
  assignments: Assignment[];
  setAssignments: (assignments: Assignment[]) => void;
  addAssignment: (assignment: Assignment) => void;
  deleteAssignment: (assignmentId: string) => void;
  updateAssignment: (assignment: Assignment) => void;
};

export const useAssignmentsStore = create<AssignmentsStore>((set) => ({
  assignments: [],
  setAssignments: (assignments) => set({ assignments }),
  addAssignment: (assignment) =>
    set((state) => ({
      assignments: [...state.assignments, assignment],
    })),
  deleteAssignment: (assignmentId) =>
    set((state) => ({
      assignments: state.assignments.filter((a) => a._id !== assignmentId),
    })),
  updateAssignment: (assignment) =>
    set((state) => ({
      assignments: state.assignments.map((a) =>
        a._id === assignment._id ? assignment : a
      ),
    })),
}));

export { emptyAssignment };
