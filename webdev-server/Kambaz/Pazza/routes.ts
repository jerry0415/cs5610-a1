import FoldersDao from "./Folders/dao";
import PostsDao from "./Posts/dao";

export default function PazzaRoutes(app) {
  const foldersDao = FoldersDao();
  const postsDao = PostsDao();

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

  const findPostsForCourse = async (req, res) => {
    const { courseId } = req.query;
    const posts = await postsDao.findPostsForCourse(courseId);
    res.json(posts);
  };

  const findPostById = async (req, res) => {
    const post = await postsDao.findPostById(req.params.postId);
    res.json(post);
  };

  const createPostForCourse = async (req, res) => {
    const currentUser = req.session["currentUser"];
    // make sure user is authenticated
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const created = await postsDao.createPost({
      ...req.body,
      author: currentUser._id,
      authorRole: currentUser.role,
    });
    res.json(created);
  };

  const updatePost = async (req, res) => {
    const status = await postsDao.updatePost(req.params.postId, req.body);
    res.send(status);
  };

  const deletePost = async (req, res) => {
    const status = await postsDao.deletePost(req.params.postId);
    res.send(status);
  };

  const markPostViewed = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const status = await postsDao.markViewed(
      req.params.postId,
      currentUser._id,
    );
    res.send(status);
  };

  // Folder routes
  app.get("/api/pazza/folders/:folderId", findFolderById);
  app.get("/api/pazza/courses/:courseId/folders", findFoldersForCourse);
  app.post("/api/pazza/courses/:courseId/folders", createFolderForCourse);
  app.put("/api/pazza/folders/:folderId", updateFolder);
  app.delete("/api/pazza/folders/:folderId", deleteFolder);
  app.post("/api/pazza/folders/delete-many", deleteFolders);

  // Post routes
  app.get("/api/pazza/posts", findPostsForCourse);
  app.post("/api/pazza/posts", createPostForCourse);
  app.get("/api/pazza/posts/:postId", findPostById);
  app.put("/api/pazza/posts/:postId", updatePost);
  app.delete("/api/pazza/posts/:postId", deletePost);
  app.post("/api/pazza/posts/:postId/view", markPostViewed);
}
