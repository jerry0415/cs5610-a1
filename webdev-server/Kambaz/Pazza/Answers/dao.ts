import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function AnswersDao() {
  function deleteAnswersForPost(postId: string) {
    return model.deleteMany({ post: postId });
  }

  function findAnswersForPost(postId: string) {
    return model.find({ post: postId }).sort({ createdAt: 1 });
  }

  function findAnswersForCourse(courseId: string) {
    return model.find({ course: courseId });
  }

  function createAnswer(answer: Record<string, unknown>) {
    const now = new Date();
    return model.create({
      ...answer,
      _id: uuidv4(),
      createdAt: now,
      updatedAt: now,
    });
  }

  function updateAnswer(answerId: string, updates: Record<string, unknown>) {
    return model.updateOne(
      { _id: answerId },
      { $set: { ...updates, updatedAt: new Date() } },
    );
  }

  function deleteAnswer(answerId: string) {
    return model.deleteOne({ _id: answerId });
  }

  return {
    findAnswersForPost,
    findAnswersForCourse,
    createAnswer,
    updateAnswer,
    deleteAnswer,
    deleteAnswersForPost,
  };
}
