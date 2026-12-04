import type { PazzaPost } from "../types";

function isInstructor(role: PazzaPost["authorRole"]) {
  return role === "FACULTY" || role === "TA" || role === "ADMIN";
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

type Props = {
  post: PazzaPost;
  selected?: boolean;
  onSelect?: (postId: string) => void;
};

export default function PostListItem({ post, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      id={`wd-pazza-post-${post._id}`}
      onClick={() => onSelect?.(post._id)}
      // border color changes when selected
      className={`w-full rounded-lg border px-2 py-2 text-left ${
        selected
          ? "border-blue-500 bg-blue-50"
          : "border-neutral-200 bg-white hover:bg-neutral-50"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-bold text-sm text-neutral-900">
          {post.summary}
        </span>
        <span className="text-xs text-neutral-500">
          {formatTime(post.createdAt)}
        </span>
      </div>

      <div className="mt-0.5 text-xs text-neutral-500">
        {isInstructor(post.authorRole) ? "instructor" : "student"}
      </div>

      {/* Used tailwind utility that limits text to 3 lines! */}
      <p className="mt-1 line-clamp-3 text-sm text-neutral-600">
        {post.details}
      </p>
    </button>
  );
}
