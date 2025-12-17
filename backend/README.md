# Backend Setup Instructions

## Installation

1. Navigate to backend directory:
   \`\`\`bash
   cd backend
   npm install
   \`\`\`

2. Create \`.env\` file from \`.env.example\` and update values:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

3. Ensure MongoDB is running locally or update MONGODB_URI

4. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- POST /api/auth/refresh - Refresh access token
- POST /api/auth/logout - Logout user

### Public Endpoints
- GET /api/about - Get about info
- GET /api/skills - Get all skills
- GET /api/skills/category/:category - Get skills by category
- GET /api/projects - Get all projects
- GET /api/projects/featured - Get featured projects
- GET /api/blogs - Get published blogs
- GET /api/experience - Get experience
- GET /api/services - Get services
- GET /api/testimonials - Get testimonials
- GET /api/testimonials/featured - Get featured testimonials
- POST /api/contact - Create contact message
- GET /api/media - Get all media
- GET /api/media/type/:type - Get media by type

### Admin Endpoints (Requires JWT + Admin Role)
- POST /api/about - Create about
- PUT /api/about/:id - Update about
- DELETE /api/about/:id - Delete about
- POST /api/skills - Create skill
- PUT /api/skills/:id - Update skill
- DELETE /api/skills/:id - Delete skill
- POST /api/projects - Create project
- PUT /api/projects/:id - Update project
- DELETE /api/projects/:id - Delete project
- POST /api/blogs - Create blog
- PUT /api/blogs/:id - Update blog
- DELETE /api/blogs/:id - Delete blog
- POST /api/experience - Create experience
- PUT /api/experience/:id - Update experience
- DELETE /api/experience/:id - Delete experience
- POST /api/services - Create service
- PUT /api/services/:id - Update service
- DELETE /api/services/:id - Delete service
- POST /api/testimonials - Create testimonial
- PUT /api/testimonials/:id - Update testimonial
- DELETE /api/testimonials/:id - Delete testimonial
- GET /api/contact - Get all messages
- GET /api/contact/unread - Get unread messages
- POST /api/contact/:id/reply - Reply to message
- DELETE /api/contact/:id - Delete message
- POST /api/media/upload - Upload media file
- DELETE /api/media/:id - Delete media
