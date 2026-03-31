# Copilot Workspace Instructions

## About this workspace
This repository is a small Express blog tutorial starter named `express-blog-intro`.
Currently the workspace only contains a `README.md` describing the intended exercise.

## What to do here
- Build a minimal Express app with a root route `/` returning plain text: `Server del mio blog`.
- Create an in-memory array of at least 5 posts.
  - Each post should include: `title`, `content`, `image`, and `tags` (an array of strings).
- Add a `/bacheca` route that returns JSON containing the list of posts.
- Configure static asset serving so post images can be served from the Express app.
- Test the routes with Postman or a similar API client. (only human)

## Workspace-specific guidance
- Do not assume there is already Node project scaffolding in the repo.
- If needed, add `package.json`, install `express`, and create the application source files.
- Keep the implementation minimal and aligned with the README learning goals.
- Add a gitignore file

## When helping the user
- Prefer simple examples and clear step-by-step instructions.
- Suggest only the files needed for a minimal working Express app.
- If the user asks for next features, propose incremental additions such as:
  - request body parsing
  - dynamic route for individual posts
  - template rendering
  - basic CRUD operations

## Not relevant
- There is no existing frontend, database, or test suite in this workspace yet.
- Do not invent complex architecture or external services without user request.
