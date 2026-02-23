Personal Notes & Bookmark Manager
A full-stack application to manage personal notes and bookmarks with user authentication, built with the MERN stack (MongoDB, Express, React/Next.js, Node).

🚀 Tech Stack
Backend: Node.js, Express.js, MongoDB, JWT, Joi (Validation)
Frontend: Next.js 14 (App Router), Tailwind CSS
Security: Helmet, CORS, Rate Limiting, XSS Clean
✨ Features
User Authentication: Secure Register/Login with JWT.
Notes Management: Create, Read, Update, Delete notes.
Bookmarks Management: Save URLs with auto-fetching titles.
Search & Filter: Search by text or filter by tags.
Responsive UI: Clean design using Tailwind CSS.
Security: HTTP headers, rate limiting, and input sanitization.
📦 Project Setup
Prerequisites
Node.js (v18 or higher)
MongoDB (Local instance or Atlas URI)
1. Backend Setup
Navigate to the server folder:
cd server
Install dependencies
npm install
Create a .env file in the server/ folder:
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/notes_manager
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
Start the server
npm run dev

2. Frontend Setup
Navigate to the client folder
cd client
Install dependencies
npm install

Create a .env.local file in the client/ folder:
NEXT_PUBLIC_API_URL=http://localhost:5000/api

Start the client
npm run dev

API Documentation
Auth Endpoints
Method
Endpoint
Description
Access
POST	/api/auth/register	Register new user	Public
POST	/api/auth/login	Login user	Public

Notes Endpoints (Protected)
Method
Endpoint
Description
Query Params
POST	/api/notes	Create a note	-
GET	/api/notes	Get all notes	?q=searchTerm&tags=tag1,tag2
GET	/api/notes/:id	Get single note	-
PUT	/api/notes/:id	Update note	-
DELETE	/api/notes/:id	Delete note	-

Bookmarks Endpoints (Protected)
Method
Endpoint
Description
Query Params
POST	/api/bookmarks	Create bookmark	-
GET	/api/bookmarks	Get all bookmarks	?q=searchTerm
PUT	/api/bookmarks/:id	Update bookmark	-
DELETE	/api/bookmarks/:id	Delete bookmark	-

🛠️ Sample cURL Requests
1. Register User
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "johndoe", "email": "john@example.com", "password": "123456"}'

  Login User
  curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "123456"}'

  Create Note
  curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -H "x-auth-token: YOUR_TOKEN_HERE" \
  -d '{"title": "Meeting Notes", "content": "Discuss project timeline", "tags": ["work"]}'

  Create Bookmark (Auto-fetch Title)
  curl -X POST http://localhost:5000/api/bookmarks \
  -H "Content-Type: application/json" \
  -H "x-auth-token: YOUR_TOKEN_HERE" \
  -d '{"url": "https://google.com"}'


  Folder Structure
Backend
server/
├── src/
│   ├── config/       # Database connection
│   ├── controllers/  # Request handlers
│   ├── middleware/   # Auth, Error handling
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── services/     # Business logic
│   ├── utils/        # Helper functions
│   └── validations/  # Joi validation schemas
├── .env
└── server.js

Frontend


client/
├── src/
│   ├── app/          # Next.js App Router pages
│   ├── components/   # Reusable UI components
│   ├── context/      # Auth Context API
│   ├── lib/          # Axios configuration
├── .env.local
└── package.json

📜 License
MIT