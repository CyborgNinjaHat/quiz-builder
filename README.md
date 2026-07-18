# Quiz Builder

**[Live Demo →](https://quiz-builder-so.netlify.app/)**

Quiz Builder is a full-stack web application that allows users to create, view, and manage custom quizzes. It supports multiple question formats, including Boolean, Input, and Checkbox.

## Project Architecture

The repository is divided into two main environments:

*   **Frontend:** A React and TypeScript application built with Vite. It handles the user interface, including the quiz creation form, the quiz library, and detailed quiz views.
*   **Backend:** A NestJS API that handles data validation and manages interactions with a PostgreSQL database using the Prisma ORM.

## Environment Setup

Create local environment files using the provided `.example` templates. 

In your terminal, run:

```bash
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

**Frontend (`frontend/.env`):**
This file sets the base URL for API requests.
```dotenv
VITE_API_BASE_URL=http://localhost:3000
```

**Backend (`backend/.env`):**
This file configures your PostgreSQL database connection and the API server port.
```dotenv
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/quiz_builder"
PORT=3000
```
*Note: Update the database credentials (username, password, host, port, or database name) if your local PostgreSQL configuration differs from the default.*

## Database Setup

1. Start your local PostgreSQL server.
2. Create a new database named `quiz_builder`.
3. Verify that the `DATABASE_URL` in `backend/.env` matches your database configuration.
4. Install the backend dependencies and run the Prisma migrations:

```bash
cd backend
npm install
npm run prisma:migrate:dev
```

*Note: Prisma automatically generates its client during the `npm install` step.*

## Running the Application

### 1. Start the Backend

From the root directory, open a terminal and run:

```bash
cd backend
npm install
npm run start:dev
```

The API will start at [http://localhost:3000](http://localhost:3000). Visiting this URL in your browser will return the API health check response.

### 2. Start the Frontend

Open a new terminal window and run:

```bash
cd frontend
npm install
npm run dev
```

Vite will start the development server and automatically open the application in your default web browser.

## Creating a Sample Quiz

1. Open the frontend application and click **Create quiz**.
2. Enter `JavaScript Fundamentals` as the title.
3. **True/False Question:** Add the prompt `JavaScript runs in web browsers.` and set the correct answer to **True**.
4. **Short Answer Question:** Add the prompt `Which keyword declares a constant?` and input `const` as the correct answer.
5. **Multiple Choice Question:** Add the prompt `Which values are JavaScript primitive types?`.
6. Add options for `String`, `Number`, and `Array`, then mark both `String` and `Number` as correct.
7. Click **Create quiz** to save it and automatically navigate to its details page.
8. Navigate to the quiz library at any time to view or delete your saved quizzes.
