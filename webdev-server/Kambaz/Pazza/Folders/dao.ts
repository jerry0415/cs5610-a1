import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function FoldersDao() {
  function findFolderById(folderId: string) {
    return model.findById(folderId);
  }

  function findFoldersForCourse(courseId: string) {
    return model.find({ course: courseId });
  }

  function createFolder(folder: { course: string; name: string }) {
    const newFolder = { ...folder, _id: uuidv4() };
    return model.create(newFolder);
  }

  // merging the folder updates with the existing folder
  function updateFolder(folderId: string, folderUpdates: { name?: string }) {
    return model.updateOne({ _id: folderId }, { $set: folderUpdates });
  }

  // this is for manage folder page single or multiple delete
  function deleteFolder(folderId: string) {
    return model.deleteOne({ _id: folderId });
  }

  function deleteFolders(folderIds: string[]) {
    return model.deleteMany({ _id: { $in: folderIds } });
  }

  return {
    findFolderById,
    findFoldersForCourse,
    createFolder,
    updateFolder,
    deleteFolder,
    deleteFolders,
  };
}
