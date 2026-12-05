"use client";

import { create } from "zustand";
import type { PazzaFolder } from "../courses/[cid]/piazza/types";
import * as client from "../courses/[cid]/piazza/client";
import type { PazzaPost } from "../courses/[cid]/piazza/types";
import type { PazzaAnswer } from "../courses/[cid]/piazza/types";
import type { PazzaFollowup } from "../courses/[cid]/piazza/types";

type PazzaStore = {
  folders: PazzaFolder[];
  posts: PazzaPost[];
  answers: PazzaAnswer[];
  followups: PazzaFollowup[];

  // store updates
  setFolders: (folders: PazzaFolder[]) => void;
  addFolder: (folder: PazzaFolder) => void;
  updateFolderLocal: (folder: PazzaFolder) => void;
  removeFolders: (folderIds: string[]) => void;
  setPosts: (posts: PazzaPost[]) => void;
  setAnswers: (answers: PazzaAnswer[]) => void;
  setFollowups: (followups: PazzaFollowup[]) => void;

  // API + store update in one place, to avoid having to maintain both separately
  loadFolders: (courseId: string) => Promise<void>;
  createFolder: (courseId: string, name: string) => Promise<PazzaFolder>;
  renameFolder: (folder: { _id: string; name: string }) => Promise<void>;
  deleteFoldersRemote: (folderIds: string[]) => Promise<void>;
  loadPosts: (courseId: string) => Promise<void>;
  createPost: (post: Partial<PazzaPost>) => Promise<PazzaPost>;
  updatePostRemote: (
    postId: string,
    updates: Partial<PazzaPost>
  ) => Promise<void>;
  deletePostRemote: (postId: string) => Promise<void>;
  markPostViewedRemote: (postId: string, userId: string) => Promise<void>;
  loadAnswers: (postId: string) => Promise<void>;
  loadAnswersForCourse: (courseId: string) => Promise<void>;
  createAnswerRemote: (answer: {
    post: string;
    course: string;
    content: string;
  }) => Promise<PazzaAnswer>;
  updateAnswerRemote: (answerId: string, content: string) => Promise<void>;
  deleteAnswerRemote: (answerId: string) => Promise<void>;

  loadFollowups: (postId: string) => Promise<void>;
  createFollowupRemote: (fu: {
    post: string;
    course: string;
    content: string;
  }) => Promise<PazzaFollowup>;
  updateFollowupRemote: (
    id: string,
    updates: { content?: string; resolved?: boolean }
  ) => Promise<void>;
  deleteFollowupRemote: (id: string) => Promise<void>;
  addReplyRemote: (
    followupId: string,
    reply: { content: string; parentReply: string | null }
  ) => Promise<void>;
  updateReplyRemote: (
    followupId: string,
    replyId: string,
    content: string
  ) => Promise<void>;
  deleteReplyRemote: (followupId: string, replyId: string) => Promise<void>;
};

export const usePazzaStore = create<PazzaStore>((set) => ({
  folders: [],
  posts: [],
  answers: [],
  followups: [],
  setFolders: (folders) => set({ folders }),
  setPosts: (posts) => set({ posts }),
  setAnswers: (answers) => set({ answers }),
  setFollowups: (followups) => set({ followups }),
  addFolder: (folder) => set((s) => ({ folders: [...s.folders, folder] })),
  updateFolderLocal: (folder) =>
    set((s) => ({
      folders: s.folders.map((f) => (f._id === folder._id ? folder : f)),
    })),
  removeFolders: (folderIds) =>
    set((s) => ({
      folders: s.folders.filter((f) => !folderIds.includes(f._id)),
    })),
  loadFolders: async (courseId) => {
    const folders = await client.findFoldersForCourse(courseId);
    set({ folders });
  },
  createFolder: async (courseId, name) => {
    const created = await client.createFolderForCourse(courseId, { name });
    set((s) => ({ folders: [...s.folders, created] }));
    return created;
  },
  renameFolder: async (folder) => {
    await client.updateFolder(folder);
    set((s) => ({
      folders: s.folders.map((f) =>
        f._id === folder._id ? { ...f, name: folder.name } : f
      ),
    }));
  },
  deleteFoldersRemote: async (folderIds) => {
    await client.deleteFolders(folderIds);
    set((s) => ({
      folders: s.folders.filter((f) => !folderIds.includes(f._id)),
    }));
  },
  loadPosts: async (courseId) => {
    const posts = await client.findPostsForCourse(courseId);
    set({ posts });
  },
  createPost: async (post) => {
    const created = await client.createPostForCourse(post);
    set((s) => ({ posts: [created, ...s.posts] }));
    return created;
  },
  updatePostRemote: async (postId, updates) => {
    await client.updatePost(postId, updates);
    set((s) => ({
      posts: s.posts.map((p) => (p._id === postId ? { ...p, ...updates } : p)),
    }));
  },
  deletePostRemote: async (postId) => {
    await client.deletePost(postId);
    set((s) => ({
      posts: s.posts.filter((p) => p._id !== postId),
      // remove all answers for the post from UI as well
      answers: s.answers.filter((a) => a.post !== postId),
      followups: s.followups.filter((f) => f.post !== postId),
    }));
  },
  markPostViewedRemote: async (postId, userId) => {
    await client.markPostViewed(postId);

    // add user to viewers list if not already there
    set((s) => ({
      posts: s.posts.map((p) =>
        p._id === postId && !p.viewers.includes(userId)
          ? { ...p, viewers: [...p.viewers, userId] }
          : p
      ),
    }));
  },
  loadAnswers: async (postId) => {
    const fetched = await client.findAnswersForPost(postId);
    set((s) => ({
      answers: [...s.answers.filter((a) => a.post !== postId), ...fetched],
    }));
  },
  loadAnswersForCourse: async (courseId) => {
    const fetched = await client.findAnswersForCourse(courseId);
    set((s) => ({
      answers: [...s.answers.filter((a) => a.course !== courseId), ...fetched],
    }));
  },
  createAnswerRemote: async (answer) => {
    const created = await client.createAnswer(answer);
    set((s) => ({ answers: [...s.answers, created] }));
    return created;
  },
  updateAnswerRemote: async (answerId, content) => {
    await client.updateAnswer(answerId, { content });
    set((s) => ({
      answers: s.answers.map((a) =>
        a._id === answerId ? { ...a, content } : a
      ),
    }));
  },
  deleteAnswerRemote: async (answerId) => {
    await client.deleteAnswer(answerId);
    set((s) => ({
      answers: s.answers.filter((a) => a._id !== answerId),
    }));
  },
  loadFollowups: async (postId) => {
    const fetched = await client.findFollowupsForPost(postId);
    set((s) => ({
      followups: [...s.followups.filter((f) => f.post !== postId), ...fetched],
    }));
  },
  createFollowupRemote: async (fu) => {
    const created = await client.createFollowup(fu);
    set((s) => ({ followups: [...s.followups, created] }));
    return created;
  },
  updateFollowupRemote: async (id, updates) => {
    await client.updateFollowup(id, updates);
    set((s) => ({
      followups: s.followups.map((f) =>
        f._id === id ? { ...f, ...updates } : f
      ),
    }));
  },
  deleteFollowupRemote: async (id) => {
    await client.deleteFollowup(id);
    set((s) => ({
      followups: s.followups.filter((f) => f._id !== id),
    }));
  },
  addReplyRemote: async (followupId, reply) => {
    const created = await client.addFollowupReply(followupId, reply);
    set((s) => ({
      followups: s.followups.map((f) =>
        f._id === followupId ? { ...f, replies: [...f.replies, created] } : f
      ),
    }));
  },
  updateReplyRemote: async (followupId, replyId, content) => {
    await client.updateFollowupReply(followupId, replyId, content);
    set((s) => ({
      followups: s.followups.map((f) =>
        f._id === followupId
          ? {
              ...f,
              replies: f.replies.map((r) =>
                r._id === replyId ? { ...r, content } : r
              ),
            }
          : f
      ),
    }));
  },
  deleteReplyRemote: async (followupId, replyId) => {
    await client.deleteFollowupReply(followupId, replyId);
    set((s) => ({
      followups: s.followups.map((f) =>
        f._id === followupId
          ? {
              ...f,
              replies: f.replies.filter((r) => r._id !== replyId),
            }
          : f
      ),
    }));
  },
}));
