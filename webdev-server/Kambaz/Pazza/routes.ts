import FoldersDao from "./Folders/dao";
import PostsDao from "./Posts/dao";
import AnswersDao from "./Answers/dao";
import FollowupsDao from "./Followups/dao";

export default function PazzaRoutes(app) {
  const foldersDao = FoldersDao();
  const postsDao = PostsDao();
  const answersDao = AnswersDao();
  const followupsDao = FollowupsDao();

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
    const { postId } = req.params;

    const status = await postsDao.deletePost(postId);

    // when a post is deleted, delete all answers for that post
    await answersDao.deleteAnswersForPost(postId);

    // when a post is deleted, delete all followups for that post
    await followupsDao.deleteFollowupsForPost(postId);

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

  const findAnswers = async (req, res) => {
    const { postId, courseId } = req.query;
    if (courseId) {
      res.json(await answersDao.findAnswersForCourse(courseId));
      return;
    }
    if (postId) {
      res.json(await answersDao.findAnswersForPost(postId));
      return;
    }
    res.status(400).json({ error: "Provide postId or courseId" });
  };

  const createAnswer = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) return res.sendStatus(401);
    const created = await answersDao.createAnswer({
      ...req.body,
      author: currentUser._id,
      authorRole: ["FACULTY", "TA", "ADMIN"].includes(currentUser.role)
        ? currentUser.role
        : "STUDENT",
    });
    res.json(created);
  };

  const updateAnswer = async (req, res) => {
    res.send(await answersDao.updateAnswer(req.params.answerId, req.body));
  };

  const deleteAnswer = async (req, res) => {
    res.send(await answersDao.deleteAnswer(req.params.answerId));
  };

  const findFollowupsForPost = async (req, res) => {
    const { postId } = req.query;
    res.json(await followupsDao.findFollowupsForPost(postId));
  };

  const createFollowup = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) return res.sendStatus(401);
    const created = await followupsDao.createFollowup({
      ...req.body,
      author: currentUser._id,
    });
    res.json(created);
  };

  const updateFollowup = async (req, res) => {
    res.send(await followupsDao.updateFollowup(req.params.id, req.body));
  };

  const deleteFollowup = async (req, res) => {
    res.send(await followupsDao.deleteFollowup(req.params.id));
  };

  const createReply = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) return res.sendStatus(401);
    const created = await followupsDao.addReply(req.params.id, {
      content: req.body.content,
      author: currentUser._id,
      parentReply: req.body.parentReply ?? null,
    });
    res.json(created);
  };

  const updateReply = async (req, res) => {
    res.send(
      await followupsDao.updateReply(
        req.params.id,
        req.params.replyId,
        req.body.content,
      ),
    );
  };

  const deleteReply = async (req, res) => {
    res.send(await followupsDao.deleteReply(req.params.id, req.params.replyId));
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

  // Answer routes
  app.get("/api/pazza/answers", findAnswers);
  app.post("/api/pazza/answers", createAnswer);
  app.put("/api/pazza/answers/:answerId", updateAnswer);
  app.delete("/api/pazza/answers/:answerId", deleteAnswer);

  // Followup routes
  app.get("/api/pazza/followups", findFollowupsForPost);
  app.post("/api/pazza/followups", createFollowup);
  app.put("/api/pazza/followups/:id", updateFollowup);
  app.delete("/api/pazza/followups/:id", deleteFollowup);
  app.post("/api/pazza/followups/:id/replies", createReply);
  app.put("/api/pazza/followups/:id/replies/:replyId", updateReply);
  app.delete("/api/pazza/followups/:id/replies/:replyId", deleteReply);
}
