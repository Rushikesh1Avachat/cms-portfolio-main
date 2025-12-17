# API Documentation

Base URL: `/api`

Authentication: protected endpoints require header `Authorization: Bearer <accessToken>`.
Admin-only endpoints also require the authenticated user to have `role: 'admin'`.

---

## Auth
- POST `/api/auth/register` — Register user
  - Body (JSON): `{ "email": "user@example.com", "password": "Pass123!", "name": "Full Name" }`
  - Response: `201` with `accessToken`, `refreshToken`, `user`

- POST `/api/auth/login` — Login
  - Body (JSON): `{ "email": "user@example.com", "password": "Pass123!" }`
  - Response: `200` with `accessToken`, `refreshToken`, `user`

- POST `/api/auth/refresh` — Refresh access token
  - Body (JSON): `{ "refreshToken": "<refresh-token>" }`
  - Response: `200` with new `accessToken`

- POST `/api/auth/logout` — Logout (revokes refresh token)
  - Headers: `Authorization: Bearer <accessToken>`
  - Body (JSON): `{ "refreshToken": "<refresh-token>" }`
  - Response: `200`

---

## About
- GET `/api/about` — Get about content (public)
  - Response: `200` with about object or `null`

- POST `/api/about` — Create or update about (admin)
  - Headers: `Authorization: Bearer <accessToken>`
  - Body: about object (title, description, image, resume, years_experience, featured)
  - Response: `201` or `200` with about object

- PUT `/api/about/:id` — Update about (admin)
  - Headers: `Authorization: Bearer <accessToken>`
  - Body: update fields

- DELETE `/api/about/:id` — Delete about (admin)
  - Headers: `Authorization: Bearer <accessToken>`

---

## Skills
- GET `/api/skills` — List all skills (public)
- GET `/api/skills/category/:category` — List skills by category (public)
- GET `/api/skills/:id` — Get skill by id (public)
- POST `/api/skills` — Create skill (admin)
  - Headers: `Authorization: Bearer <accessToken>`
  - Body example: `{ "name": "React", "category": "frontend", "proficiency": 85, "icon": "...", "description": "...", "order": 1 }`
- PUT `/api/skills/:id` — Update skill (admin)
- DELETE `/api/skills/:id` — Delete skill (admin)

---

## Projects
- GET `/api/projects` — List all projects (public)
- GET `/api/projects/featured` — Featured projects (public)
- GET `/api/projects/category/:category` — Projects by category
- GET `/api/projects/:id` — Get project by id
- POST `/api/projects` — Create project (admin)
  - Body example: `{ "title":"Project Title", "description":"...", "image":"...", "category":"web", "technologies":["React","Node"], "live_url":"https://...", "github_url":"https://...", "featured":false, "order":1 }`
- PUT `/api/projects/:id` — Update project (admin)
- DELETE `/api/projects/:id` — Delete project (admin)

---

## Blogs
- GET `/api/blogs` — Get published blogs (public)
- GET `/api/blogs/search?query=...` — Search blogs (public)
- GET `/api/blogs/slug/:slug` — Get blog by slug (public)
- GET `/api/blogs/:id` — Get blog by id (increments view count)
- POST `/api/blogs` — Create blog (admin)
  - Body example: `{ "title":"Title", "content":"...", "excerpt":"...", "image":"...", "author":"Admin", "tags":["tag1"], "published":true }
  `
- PUT `/api/blogs/:id` — Update blog (admin)
- DELETE `/api/blogs/:id` — Delete blog (admin)

---

## Experience
- GET `/api/experience` — List experience entries
- GET `/api/experience/:id` — Get experience by id
- POST `/api/experience` — Create experience (admin)
- PUT `/api/experience/:id` — Update experience (admin)
- DELETE `/api/experience/:id` — Delete experience (admin)

---

## Services
- GET `/api/services` — List services
- GET `/api/services/:id` — Get service
- POST `/api/services` — Create service (admin)
- PUT `/api/services/:id` — Update service (admin)
- DELETE `/api/services/:id` — Delete service (admin)

---

## Testimonials
- GET `/api/testimonials` — List testimonials
- GET `/api/testimonials/featured` — Featured testimonials
- GET `/api/testimonials/:id` — Get testimonial
- POST `/api/testimonials` — Create testimonial (admin)
- PUT `/api/testimonials/:id` — Update testimonial (admin)
- DELETE `/api/testimonials/:id` — Delete testimonial (admin)

---

## Contact Messages
- GET `/api/contact` — List messages (admin)
- GET `/api/contact/unread` — List unread messages (admin)
- POST `/api/contact` — Send message (public)
  - Body example: `{ "name":"John", "email":"john@example.com", "subject":"Hi", "message":"Hello" }`
- GET `/api/contact/:id` — Get a message (admin)
- POST `/api/contact/:id/reply` — Reply to a message (admin)
  - Body: `{ "replyMessage": "Your reply here" }`
- DELETE `/api/contact/:id` — Delete message (admin)

---

## Media
- GET `/api/media` — List media
- GET `/api/media/type/:type` — List by type (image/document/video)
- GET `/api/media/:id` — Get media by id
- POST `/api/media/upload` — Upload media (admin)
  - Multipart form: field `file` (use `multipart/form-data`)
- DELETE `/api/media/:id` — Delete media (admin)

---

## Health
- GET `/api/health` — Server health check

---

Notes:
- Protected endpoints require a valid `accessToken` in the `Authorization` header.
- Admin endpoints require the token's user to be an admin (middleware checks `role`).
- If you want, I can create a Postman collection or OpenAPI spec from this document.
