# MindCare

A mental health support platform with mood tracking, an AI chat companion, therapist booking, communities, and medication reminders.

## Features

- **Authentication**: signup/login with JWT
- **Mood tracking**: log moods and view a summary, plus an AI-generated daily tip
- **AI chat**: conversational support powered by Groq (`llama-3.3-70b-versatile`)
- **Therapy**: browse doctors and book or cancel sessions
- **Communities**: get suggested communities, join and leave them
- **Medication reminders**: schedule doses and receive email reminders
- **Dashboard, resources, and relaxation games**

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Axios, Recharts |
| Backend  | Spring Boot 3.5, Spring Security (JWT), Spring Data JPA, Spring AI |
| Database | MySQL 8 |
| Other    | Groq API (LLM), Gmail SMTP (email) |

## Project Structure

```
MindCare/
├── Mindcare-main/                              # React frontend
└── MindCare-SpringBackend-master/
    └── Mind-Care_backend/                      # Spring Boot backend
```

## Prerequisites

- Java 21 or newer (set `JAVA_HOME`)
- Node.js 18+ and npm
- MySQL 8
- A [Groq API key](https://console.groq.com)
- A Gmail account with an [App Password](https://myaccount.google.com/apppasswords) (only needed for email reminders)

## Setup

### 1. Database

```sql
CREATE DATABASE mindcare;
```

Tables are created automatically on first run.

### 2. Backend

```bash
cd MindCare-SpringBackend-master/Mind-Care_backend/src/main/resources
```

Copy `application.properties.example` to `application.properties` and fill in your MySQL password, Groq API key, and Gmail credentials. This file is git-ignored, so your secrets stay local.

Then run:

```bash
cd MindCare-SpringBackend-master/Mind-Care_backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

The API starts at `http://localhost:5051`.

### 3. Frontend

```bash
cd Mindcare-main
npm install
npm run dev
```

Open `http://localhost:5173`.

## Notes

- The frontend calls the backend at `http://localhost:5051`, which is hardcoded in several files under `src/`.
- The `Games` page links to two separate apps (`localhost:3000` and `localhost:5174`) that are not part of this repository.
- The `server/` folder inside the frontend is an older Node/Express backend. It is not needed and conflicts with the Spring backend on port 5051, so don't run both.

## Disclaimer

MindCare is a student project and is not a substitute for professional mental health care. If you or someone you know is in crisis, contact local emergency services or a crisis helpline.
