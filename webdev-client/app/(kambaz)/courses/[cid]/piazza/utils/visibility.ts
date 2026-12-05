import type { PazzaPost } from "../types";
import { isInstructor } from "./permissions";
import type { User } from "@/app/(kambaz)/account/AccountContext";

export function canViewPost(post: PazzaPost, user: User | null | undefined) {
  if (!user) return false;

  // public post
  if (post.visibility === "EVERYONE") return true;

  // owner
  if (post.author === user._id) return true;

  // selected recipients
  if (post.visibleTo?.includes(user._id)) return true;

  // instructors
  if (post.visibleTo?.includes("INSTRUCTORS") && isInstructor(user))
    return true;
  return false;
}
