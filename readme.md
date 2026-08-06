# AI Ticket Assistant | Watch it Live -> https://ai-ticket-assistant-1-75os.onrender.com/

An event-driven, AI-powered support ticket management system. Tickets are automatically triaged, prioritized, and routed to the best-matched support engineer using an asynchronous processing pipeline — with zero manual intervention required for the initial assignment.

## Why this exists

Manual ticket triage doesn't scale: someone has to read every incoming ticket, judge its urgency, figure out which engineer has the right skills, and assign it — all before actual resolution work even starts. This project automates that entire triage layer using an LLM-driven pipeline, so support engineers spend their time solving problems instead of sorting them.

## Architecture

```
Client (React)
   │
   ▼
Express API ──── saves ticket (MongoDB) ──── emits "ticket/created" event
                                                        │
                                                        ▼
                                          Inngest (event orchestration)
                                                        │
                                     ┌──────────────────┼──────────────────┐
                                     ▼                  ▼                  ▼
                            Fetch ticket      Call Gemini AI for      Match & assign
                            from MongoDB      priority/skills/notes   moderator by skill
                                                        │
                                                        ▼
                                          Email notification (Mailtrap/SMTP)
```

Ticket creation is decoupled from AI processing via an event bus (Inngest), rather than processing synchronously inside the request/response cycle. This keeps API latency low, and each processing step is independently retryable if it fails (e.g. a transient AI API error doesn't require re-running the whole pipeline).

## Features

- **JWT-based authentication** with bcrypt password hashing
- **Role-based access control** — `user`, `moderator`, `admin`, each with different ticket visibility and permissions
- **Event-driven AI triage pipeline** — on ticket creation, an async workflow:
  1. Fetches the ticket
  2. Calls Gemini to generate a priority level, technical skill tags, and resolution notes
  3. Matches the ticket to a moderator whose skill set overlaps with the AI-identified requirements (falls back to an admin if no match)
  4. Sends an email notification to the assignee
- **Admin panel** for managing user roles and skill tags
- **Retryable, observable background jobs** via the Inngest dev dashboard — every step of every run is inspectable, with automatic retry on transient failures

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React (Vite), React Router, Tailwind CSS + DaisyUI, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB (Mongoose) |
| Auth | JWT, bcrypt |
| Background jobs / orchestration | Inngest |
| AI | Google Gemini API |
| Email | Nodemailer (Mailtrap for dev/testing) |

## Getting started

### Prerequisites

- Node.js v18+
- A MongoDB instance (local or [Atlas](https://www.mongodb.com/cloud/atlas))
- A [Google Gemini API key](https://aistudio.google.com/apikey)
- A [Mailtrap](https://mailtrap.io) account (free tier is enough for testing)

### Backend

```bash
cd ai-ticket-assistant
npm install
cp .env.example .env
# fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY, Mailtrap SMTP creds
npm run dev
```

In a second terminal, start the Inngest dev server (handles background AI processing):

```bash
npm run inngest-dev
```

This opens a local dashboard at `http://localhost:8288` where every pipeline run — and every step within it — can be inspected live.

### Frontend

```bash
cd ai-ticket-frontend
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:5173`.

## How ticket processing works, in detail

1. A user submits a ticket (title + description) via `POST /api/tickets`.
2. The backend persists the ticket with status `TODO` and emits a `ticket/created` event — the HTTP response returns immediately, without waiting on AI processing.
3. An Inngest function picks up the event and, as a series of independently-retryable steps:
   - Marks the ticket `IN_PROGRESS`
   - Sends the ticket content to Gemini, which returns a structured `{ priority, helpfulNotes, relatedSkills }` object
   - Queries for a `moderator` whose `skills` array overlaps with `relatedSkills`; falls back to any `admin` if no match is found
   - Emails the assignee
4. The ticket detail page reflects the AI-generated priority, notes, and skill tags, along with who it was assigned to.

## Project structure

```
ai-ticket-assistant/       Backend
├── controllers/           Route handlers (auth, tickets)
├── models/                Mongoose schemas (User, Ticket)
├── routes/                Express routers
├── middlewares/           JWT auth middleware
├── inngest/
│   ├── client.js          Inngest client config
│   └── functions/         Event-driven background jobs
└── utils/                 Gemini AI integration, mailer

ai-ticket-frontend/         Frontend
└── src/
    ├── pages/             Login, Signup, Tickets, TicketDetail, Admin
    ├── components/        Navbar, ProtectedRoute
    └── config/             API base URL + auth headers
```

## License

MIT
