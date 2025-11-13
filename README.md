# Quiz Builder

A full-stack web application for creating and managing custom quizzes with multiple question types. Built with Node.js, Express, TypeScript, PostgreSQL, React, Next.js, and Tailwind CSS.

## Features

- **Create Quizzes**: Build custom quizzes with multiple question types
  - Boolean (True/False) questions
  - Input (Short text answer) questions
  - Checkbox (Multiple choice with multiple correct answers) questions
- **View All Quizzes**: Browse all created quizzes in a dashboard
- **View Quiz Details**: See full quiz structure with all questions and answers
- **Delete Quizzes**: Remove quizzes from the database

## Tech Stack

### Backend
- Node.js with Express.js
- TypeScript
- PostgreSQL 17
- Prisma ORM

### Frontend
- React.js
- Next.js 14
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod (form validation)

## Project Structure

```
quiz-builder/
├── backend/              # Express.js backend
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── routes/       # API routes
│   │   └── index.ts      # Entry point
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   ├── package.json
│   └── tsconfig.json
├── frontend/             # Next.js frontend
│   ├── app/
│   │   ├── create/       # Quiz creation page
│   │   ├── quizzes/      # Quiz list and detail pages
│   │   ├── services/     # API service functions
│   │   └── layout.tsx    # Root layout
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **PostgreSQL** (v17 or higher)
- **npm** or **yarn**

## Setup Instructions

### 1. Database Setup

1. Install PostgreSQL 17 if you haven't already
2. Create a new database for the project:

```sql
CREATE DATABASE quiz_builder;
```

3. Note your PostgreSQL connection details (host, port, username, password)

### 2. Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

4. Update the `.env` file with your database credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/quiz_builder?schema=public"
PORT=3001
```

Replace `username` and `password` with your PostgreSQL credentials.

5. Generate Prisma Client:

```bash
npm run prisma:generate
```

6. Run database migrations:

```bash
npm run prisma:migrate
```

This will create the necessary tables in your database.

7. Start the backend server:

```bash
npm run dev
```

The backend server will run on `http://localhost:3001`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the `frontend` directory:

```bash
cp .env.example .env.local
```

4. Update `.env.local` with the backend API URL (if different from default):

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

5. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

### Creating a Quiz

1. Navigate to `http://localhost:3000/create`
2. Enter a quiz title
3. Add questions by clicking "Add Question"
4. For each question:
   - Select the question type (Boolean, Input, or Checkbox)
   - Enter the question text
   - For Boolean: Select True or False as the correct answer
   - For Input: Enter the correct text answer
   - For Checkbox: 
     - Enter options (one per line)
     - Select all correct answers
5. Click "Create Quiz" to save

### Viewing Quizzes

1. Navigate to `http://localhost:3000/quizzes`
2. See all quizzes with their titles and question counts
3. Click "View Details" to see full quiz structure
4. Click the delete icon to remove a quiz

## API Endpoints

### POST /quizzes
Create a new quiz.

**Request Body:**
```json
{
  "title": "My Quiz",
  "questions": [
    {
      "type": "boolean",
      "question": "Is the sky blue?",
      "options": [],
      "correctAnswers": ["true"]
    }
  ]
}
```

### GET /quizzes
Get all quizzes with titles and question counts.

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "My Quiz",
    "questionCount": 5,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### GET /quizzes/:id
Get full details of a specific quiz.

**Response:**
```json
{
  "id": "uuid",
  "title": "My Quiz",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z",
  "questions": [
    {
      "id": "uuid",
      "type": "boolean",
      "question": "Is the sky blue?",
      "options": [],
      "correctAnswers": ["true"]
    }
  ]
}
```

### DELETE /quizzes/:id
Delete a quiz by ID.

**Response:** 204 No Content

## Code Quality

The project includes ESLint and Prettier for code quality and formatting:

### Backend
- ESLint configuration: `.eslintrc.json`
- Prettier configuration: `.prettierrc`

### Frontend
- ESLint configuration: `.eslintrc.json` (Next.js defaults)
- Prettier configuration: `.prettierrc`

To format code:
```bash
# Backend
cd backend
npx prettier --write "src/**/*.ts"

# Frontend
cd frontend
npx prettier --write "app/**/*.{ts,tsx}"
```

## Development Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Sample Quiz Creation

Here's an example of creating a quiz via the API:

```bash
curl -X POST http://localhost:3001/quizzes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Science Quiz",
    "questions": [
      {
        "type": "boolean",
        "question": "Water boils at 100 degrees Celsius at sea level.",
        "options": [],
        "correctAnswers": ["true"]
      },
      {
        "type": "input",
        "question": "What is the chemical symbol for gold?",
        "options": [],
        "correctAnswers": ["Au"]
      },
      {
        "type": "checkbox",
        "question": "Which of the following are planets?",
        "options": ["Earth", "Moon", "Mars", "Sun"],
        "correctAnswers": ["0", "2"]
      }
    ]
  }'
```

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure the database exists
- Verify network connectivity to PostgreSQL

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Next.js will automatically use the next available port, or set it in `package.json`

### Prisma Issues
- Run `npm run prisma:generate` after schema changes
- Run `npm run prisma:migrate` to apply migrations
- Check Prisma schema syntax

## License

ISC

