import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import mongoose from "mongoose";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import PazzaRoutes from "./Kambaz/Pazza/routes";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(CONNECTION_STRING);

console.log(`Connected to database!`);

const app = express();
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  }),
);
const sessionOptions: session.SessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}
app.use(session(sessionOptions));
app.use(express.json());
Lab5(app);

app.get("/lab6/status", (req, res) => {
  const uri = process.env.DATABASE_CONNECTION_STRING;
  if (!uri) {
    res.json({
      mongo: false,
      database: "not configured",
      note: "DATABASE_CONNECTION_STRING is not set.",
    });
    return;
  }
  res.json({
    mongo: mongoose.connection.readyState === 1,
    database: "configured",
  });
});

Hello(app);
UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);
PazzaRoutes(app);
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server listening on ${port}`);
});
