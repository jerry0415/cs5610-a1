import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const PAZZA_API = `${HTTP_SERVER}/api/pazza`;

// create axios instance with credentials, so that we have session cookies sent with requests
const axiosWithCredentials = axios.create({ withCredentials: true });

export const findFoldersForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${PAZZA_API}/courses/${courseId}/folders`);
  return data;
};

export const createFolderForCourse = async (
  courseId: string,
  folder: { name: string }
) => {
  const { data } = await axios.post(
    `${PAZZA_API}/courses/${courseId}/folders`,
    folder
  );
  return data;
};

export const updateFolder = async (folder: { _id: string; name: string }) => {
  const { data } = await axios.put(`${PAZZA_API}/folders/${folder._id}`, {
    name: folder.name,
  });
  return data;
};

export const deleteFolder = async (folderId: string) => {
  const { data } = await axios.delete(`${PAZZA_API}/folders/${folderId}`);
  return data;
};

export const deleteFolders = async (folderIds: string[]) => {
  const { data } = await axios.post(`${PAZZA_API}/folders/delete-many`, {
    folderIds,
  });
  return data;
};

export const findPostsForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${PAZZA_API}/posts`, {
    params: { courseId },
  });
  return data;
};

export const findPostById = async (postId: string) => {
  const { data } = await axios.get(`${PAZZA_API}/posts/${postId}`);
  return data;
};

export const createPostForCourse = async (post: unknown) => {
  const { data } = await axiosWithCredentials.post(`${PAZZA_API}/posts`, post);
  return data;
};

export const updatePost = async (postId: string, updates: unknown) => {
  const { data } = await axiosWithCredentials.put(
    `${PAZZA_API}/posts/${postId}`,
    updates
  );
  return data;
};

export const deletePost = async (postId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${PAZZA_API}/posts/${postId}`
  );
  return data;
};

export const markPostViewed = async (postId: string) => {
  const { data } = await axiosWithCredentials.post(
    `${PAZZA_API}/posts/${postId}/view`
  );
  return data;
};

export const findAnswersForPost = async (postId: string) => {
  const { data } = await axios.get(`${PAZZA_API}/answers`, {
    params: { postId },
  });
  return data;
};

export const createAnswer = async (answer: {
  post: string;
  course: string;
  content: string;
}) => {
  const { data } = await axiosWithCredentials.post(
    `${PAZZA_API}/answers`,
    answer
  );
  return data;
};

export const updateAnswer = async (
  answerId: string,
  updates: { content: string }
) => {
  const { data } = await axiosWithCredentials.put(
    `${PAZZA_API}/answers/${answerId}`,
    updates
  );
  return data;
};

export const deleteAnswer = async (answerId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${PAZZA_API}/answers/${answerId}`
  );
  return data;
};

export const findAnswersForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${PAZZA_API}/answers`, {
    params: { courseId },
  });
  return data;
};
