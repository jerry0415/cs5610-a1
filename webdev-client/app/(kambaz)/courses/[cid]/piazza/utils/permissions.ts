import type { User } from "@/app/(kambaz)/account/AccountContext";

export function isInstructor(user: User | null | undefined) {
  return ["FACULTY", "TA", "ADMIN"].includes(user?.role ?? "");
}

// check if the user can manage content
export function canManageContent(
  user: User | null | undefined,
  authorId: string
) {
  if (!user) return false;
  return isInstructor(user) || user._id === authorId;
}
