# STUDY-BUDDY

![alt text](Frontend/src/Assets/studybuddy_logo.png)

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Technologies Used](#technologies-used)

## Introduction

STUDY-BUDDY is an educational platform where students can browse NCERT-style questions and expert-written answers across Biology, Chemistry and Physics (classes 11 & 12), study them as flashcards or auto-generated practice quizzes, track a daily study streak, save questions as bookmarks and notes, and search across all subjects. It has its own JWT-based authentication system and an admin panel for managing content and users.

![alt text](<Frontend/src/Assets/Readme/Screenshot (1678).png>)

## Features

- JWT-based authentication (register/login) with hashed passwords (argon2), server-side email/password validation, and brute-force rate limiting on login/register.
- Full-text search across all subjects' questions, from the navbar on every page.
- Browse page to explore all chapters by subject and class.
- Flashcard study mode and an auto-generated multiple-choice practice quiz for every chapter.
- Daily study streak tracking, shown on the homepage and in your profile.
- Bookmark any question and attach personal notes to revisit later; manage both from your profile.
- Account settings (edit profile, change password) from the profile drawer.
- Public leaderboard ranking students by longest study streak.
- Dark mode, applied consistently across the whole app.
- Role-based admin panel: manage books/chapters/questions, view and block/unblock users, and see real usage stats (books, questions, registered users) on charts.
- Responsive design for mobile, tablet and desktop.

## Installation

To run this application locally, follow these steps:

1. Clone this repository to your local machine:

```bash
git clone https://github.com/RanjeetRaj444/Study-Buddy.git
cd Study-Buddy
```

2. **Backend setup** — in `Backend/`:

```bash
cd Backend
npm install
cp .env.example .env   # then fill in MONGO_URL and JWT_SECRET
npm run seed            # populates Biology/Chemistry/Physics with sample NCERT-style content
npm start                # runs on http://localhost:3001
```

To promote a user to admin (there's no self-serve way, by design), set their `role` field to `"admin"` directly in MongoDB after they've registered once.

3. **Frontend setup** — in `Frontend/`:

```bash
cd Frontend
npm install
cp .env.example .env    # VITE_API_URL defaults to http://localhost:3001
npm run dev              # runs on http://localhost:5173
```

Usage

- Create an account or log in to your existing account.
- Browse the collection of books by subject and class.
- Click on a book to view its chapters and questions.
- Study a chapter with flashcards, or take a practice quiz to test yourself.
- Bookmark questions and add notes to revisit later from your profile.
- Keep your daily study streak going and check the leaderboard to see how you rank.

### Home Page after login

![alt text](<Frontend/src/Assets/Readme/Screenshot (1681).png>)

#### Login Page

![alt text](<Frontend/src/Assets/Readme/Screenshot (1679).png>)

### Signup Page

![alt text](<Frontend/src/Assets/Readme/Screenshot (1680).png>)

### Books Page

![alt text](<Frontend/src/Assets/Readme/Screenshot (1682).png>)

### Particular book Page

![alt text](<Frontend/src/Assets/Readme/Screenshot (1683).png>)

## Technologies Used

Frontend

- React
- Css
- Javascript
- HTML
- Chakra UI
- Redux

Backend

- Node.js
- Express.js
- MongoDB / Mongoose
- Jsonwebtoken
- Argon2 (password hashing)
