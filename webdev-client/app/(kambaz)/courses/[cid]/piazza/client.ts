import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const PAZZA_API = `${HTTP_SERVER}/api/pazza`;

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
