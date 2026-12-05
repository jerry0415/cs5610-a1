# Final Project Kambaz Pazza

Pazza is a Piazza-style Q&A module integrated into Kambaz. Each course has its own folders, posts, answers, and follow-up discussions, persisted in MongoDB and served by the Express API.

## Team

Mingxuan Liu

- Client repo: [https://github.com/jerry0415/cs5610-a1/tree/final-pazza](https://github.com/jerry0415/cs5610-a1/tree/final-pazza)
- Server repo: [https://github.com/jerry0415/webdev-server/tree/final-pazza](https://github.com/jerry0415/webdev-server/tree/final-pazza)
- Deployed client: [https://cs5610-a1-git-final-pazza-jerry-l2.vercel.app/](https://cs5610-a1-git-final-pazza-jerry-l2.vercel.app/)
- Deployed API: [https://webdev-server-1-j8ts.onrender.com](https://webdev-server-1-j8ts.onrender.com)

## Mongo Collection Design

Pazza adds four collections on top of the existing Kambaz database: `pazza_folders`, `pazza_posts`, `pazza_answers`, and `pazza_followups`.

Folders are standalone entities tied only to a course. Each course has its own set of folders.

Posts are the main entity. They store core content and metadata, plus a visibility model: either a public post (`EVERYONE`) or a selected audience (`visibleTo` user ids, including the `INSTRUCTORS` sentinel). A `viewers` array records who has opened the post and supports Class at a Glance counts.

Answers are student or instructor replies to a post. They are stored as separate documents (not embedded) so we can query all answers for a course efficiently—useful for Class at a Glance. The tradeoff is cascade delete: when a post is removed, its answers must be deleted as well. Answers reference the post by id.

Follow-ups also reference a post by id and live in their own collection. Nested replies are stored as an embedded array on each follow-up. Embedding replies keeps cleanup simple: deleting a follow-up removes its replies without recursive deletes across a separate replies collection.

## ContentItem

`ContentItem` is a shared component for plain-text bodies (answers, follow-ups, and replies). It provides inline edit and action controls, shown based on the current user’s role and permissions. It is not used for rich-text create/edit or for Markdown display of post details.

## Store Design

The Pazza Zustand store differs slightly from the other Kambaz stores: API calls are wrapped as shared handlers inside the store. CRUD actions (for example, creating a post) call one store method that both updates local state and sends the mutation to the backend, so React components do not need to keep two places in sync. Shared `loadXxx` handlers fetch each entity type and merge results into the store.

## Stack

| Layer  | Tech                                                  |
| ------ | ----------------------------------------------------- |
| Client | Next.js (App Router), React, Tailwind, Zustand, Axios |
| RTE    | `@uiw/react-md-editor`                                |
| API    | Node.js, Express, session cookies                     |
| DB     | MongoDB + Mongoose                                    |
