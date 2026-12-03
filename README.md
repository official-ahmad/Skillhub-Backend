# SkillHub Backend

REST API backend for **SkillHub**, the student portal and LMS built for the **BSSE department at Air University Islamabad**. It powers authentication, courses, quizzes, quiz statistics, PDF resources and the admin portal with role-based access.

🌐 **Frontend:** [auskillhub.tech](https://auskillhub.tech)
🔗 **Frontend repo:** [official-ahmad/Skill-Hub](https://github.com/official-ahmad/Skill-Hub)

---

## Features

- **Authentication** – secure login for students and a separate admin login
- **Role-based admin access** – admin roles and protected admin-only routes
- **Course management** – admins can add and manage courses
- **Quizzes & quiz stats** – course quizzes with performance statistics
- **PDF resources** – upload and serve course PDFs
- **Database seeding** – seed script to populate initial data
- **Production ready** – hosted on a VPS

## Tech Stack

| Layer      | Technology          |
| ---------- | ------------------- |
| Runtime    | Node.js             |
| Language   | JavaScript          |
| Framework  | Express.js          |
| Database   | MongoDB (Mongoose)  |
| Hosting    | VPS                 |

## Project Structure

```
backend/
├── config/                  # App and database configuration
├── controllers/             # Request handlers (business logic entry points)
├── middleware/              # Auth, role checks and other middleware
├── models/                  # Database schemas and models
├── routes/                  # API route definitions
├── services/                # Reusable service logic (e.g. admin roles)
├── utils/                   # Helper functions
├── expandCourseQuizzes.js   # Script to expand quizzes for courses
├── seed.js                  # Database seeding script
├── index.js                 # Server entry point
├── package.json             # Dependencies and scripts
└── .gitignore
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer
- npm (comes with Node.js)
- A running MongoDB instance (local or cloud)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/official-ahmad/<your-backend-repo>.git
cd <your-backend-repo>

# 2. Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root and add your own values. Typical variables for this setup:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
CLIENT_URL=http://localhost:5173
```

> Never commit your real `.env` file. It is already covered by `.gitignore`.

### Seed the database

```bash
node seed.js
```

To expand quizzes for existing courses:

```bash
node expandCourseQuizzes.js
```

### Run the server

```bash
# Start
npm start

# Or with auto-reload during development (if configured)
npm run dev
```

The API will run at `http://localhost:5000` (or the port set in `.env`).

## API Overview

| Area      | Description                                   |
| --------- | --------------------------------------------- |
| Auth      | Student and admin login                       |
| Courses   | List, view and (admin) add or edit courses    |
| Quizzes   | Fetch quizzes, submit attempts, view stats    |
| Admin     | Admin roles and protected management routes   |

Exact endpoints are defined in the `routes/` folder.

## Deployment

The backend is hosted on a **VPS**. Typical deployment steps:

1. Pull the latest code on the server
2. Run `npm install --production`
3. Set the production `.env` values
4. Start the app with a process manager such as **PM2** (`pm2 start index.js --name skillhub-backend`)
5. Put it behind **Nginx** as a reverse proxy with HTTPS

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

## Contributors

Thanks to everyone who has contributed to SkillHub Backend:

- **Ahmad** – [@official-ahmad](https://github.com/official-ahmad)
- Muhammad Ahmad Ali - [official-ahmad](https://github.com/beingahmadali)

## Author

**Muhammad Ahmad Ali** – BSSE, Air University Islamabad
GitHub: [@official-ahmad](https://github.com/official-ahmad)
