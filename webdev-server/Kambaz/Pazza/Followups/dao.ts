import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function FollowupsDao() {
  function findFollowupsForPost(postId: string) {
    return model.find({ post: postId }).sort({ createdAt: 1 });
  }

  function createFollowup(fu: Record<string, unknown>) {
    const now = new Date();
    return model.create({
      ...fu,
      _id: uuidv4(),
      resolved: false,
      replies: [],
      createdAt: now,
      updatedAt: now,
    });
  }

  function updateFollowup(id: string, updates: Record<string, unknown>) {
    return model.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: new Date() } },
    );
  }

  function deleteFollowup(id: string) {
    return model.deleteOne({ _id: id });
  }

  function deleteFollowupsForPost(postId: string) {
    return model.deleteMany({ post: postId });
  }

  async function addReply(
    followupId: string,
    reply: { content: string; author: string; parentReply: string | null },
  ) {
    const now = new Date();
    const doc = {
      _id: uuidv4(),
      ...reply,
      createdAt: now,
      updatedAt: now,
    };
    await model.updateOne(
      { _id: followupId },
      // append the new reply to the replies array
      { $push: { replies: doc }, $set: { updatedAt: now } },
    );
    return doc;
  }

  function updateReply(followupId: string, replyId: string, content: string) {
    // find and search for the reply by id and update the content
    return model.updateOne(
      { _id: followupId, "replies._id": replyId },
      {
        $set: {
          "replies.$.content": content,
          "replies.$.updatedAt": new Date(),
          updatedAt: new Date(),
        },
      },
    );
  }

  function deleteReply(followupId: string, replyId: string) {
    // delete from the replies array
    return model.updateOne(
      { _id: followupId },
      {
        $pull: { replies: { _id: replyId } },
        $set: { updatedAt: new Date() },
      },
    );
  }

  return {
    findFollowupsForPost,
    createFollowup,
    updateFollowup,
    deleteFollowup,
    deleteFollowupsForPost,
    addReply,
    updateReply,
    deleteReply,
  };
}
