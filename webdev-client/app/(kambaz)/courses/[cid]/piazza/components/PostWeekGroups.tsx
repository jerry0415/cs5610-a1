import type { PazzaPost } from "../types";
import { groupPostsByTime } from "../utils/postUtils";
import Accordion from "./shared/Accordion";
import PostListItem from "./PostListItem";

type Props = {
  posts: PazzaPost[];
  selectedPostId?: string | null;
  onSelectPost?: (postId: string) => void;
};

export default function PostWeekGroups({
  posts,
  selectedPostId,
  onSelectPost,
}: Props) {
  const buckets = groupPostsByTime(posts);

  if (buckets.length === 0) {
    return <p className="text-sm text-neutral-500">No posts</p>;
  }

  return (
    <div id="wd-pazza-post-groups" className="flex flex-col">
      {buckets.map((bucket) => (
        <Accordion key={bucket.key} title={bucket.title} defaultOpen>
          <div className="flex flex-col gap-1">
            {bucket.posts.map((post) => (
              <PostListItem
                key={post._id}
                post={post}
                selected={selectedPostId === post._id}
                onSelect={onSelectPost}
              />
            ))}
          </div>
        </Accordion>
      ))}
    </div>
  );
}
