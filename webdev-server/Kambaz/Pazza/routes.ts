import FoldersDao from "./Folders/dao";

export default function PazzaRoutes(app) {
  const foldersDao = FoldersDao();

  const findFolderById = async (req, res) => {
    const folder = await foldersDao.findFolderById(req.params.folderId);
    res.json(folder);
  };

  // retrieve all folders for a course
  const findFoldersForCourse = async (req, res) => {
    const { courseId } = req.params;
    const folders = await foldersDao.findFoldersForCourse(courseId);
    res.json(folders);
  };

  const createFolderForCourse = async (req, res) => {
    const { courseId } = req.params;
    const created = await foldersDao.createFolder({
      ...req.body,
      course: courseId,
    });
    res.json(created);
  };

  const updateFolder = async (req, res) => {
    const status = await foldersDao.updateFolder(req.params.folderId, req.body);
    res.send(status);
  };

  const deleteFolder = async (req, res) => {
    const status = await foldersDao.deleteFolder(req.params.folderId);
    res.send(status);
  };

  const deleteFolders = async (req, res) => {
    const { folderIds } = req.body; // { folderIds: ["id1", "id2"] }
    const status = await foldersDao.deleteFolders(folderIds || []);
    res.send(status);
  };

  app.get("/api/pazza/folders/:folderId", findFolderById);
  app.get("/api/pazza/courses/:courseId/folders", findFoldersForCourse);
  app.post("/api/pazza/courses/:courseId/folders", createFolderForCourse);
  app.put("/api/pazza/folders/:folderId", updateFolder);
  app.delete("/api/pazza/folders/:folderId", deleteFolder);
  app.post("/api/pazza/folders/delete-many", deleteFolders);
}
