import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function PostsDao() {
  function findPostsForCourse(courseId: string) {
    // sorted by createdAt descending
    return model.find({ course: courseId }).sort({ createdAt: -1 });
  }

  function findPostById(postId: string) {
    return model.findById(postId);
  }

  function createPost(post: Record<string, unknown>) {
    const now = new Date();
    return model.create({
      ...post,
      _id: uuidv4(),
      viewers: [],
      createdAt: now,
      updatedAt: now,
    });
  }

  function updatePost(postId: string, updates: Record<string, unknown>) {
    return model.updateOne(
      { _id: postId },
      { $set: { ...updates, updatedAt: new Date() } },
    );
  }

  function deletePost(postId: string) {
    return model.deleteOne({ _id: postId });
  }

  // track views
  function markViewed(postId: string, userId: string) {
    return model.updateOne({ _id: postId }, { $addToSet: { viewers: userId } });
  }

  return {
    findPostsForCourse,
    findPostById,
    createPost,
    updatePost,
    deletePost,
    markViewed,
  };
}
