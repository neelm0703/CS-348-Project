# ApplicationBoard

A web app for tracking internship and job applications, built for the CS 348 semester project. You can add applications with a company, role and status, filter them, see how many you have in each status, and create your own statuses.

**Live app:** <https://applicationboard-473268526043.us-central1.run.app>

| Part | Technology |
| --- | --- |
| Backend | Python, FastAPI, SQLAlchemy |
| Database | PostgreSQL, hosted on Supabase |
| Frontend | React, Vite |
| Hosting | Google Cloud Run |

## AI Usage

### Tools used

The only AI tool I used was Claude Code, Anthropic's coding assistant, inside VS Code.

### What the AI assisted with

- **Backend and database:** I wrote most of the backend myself, including the database models, login, and the application routes and their queries. I used AI to plan the routes and explain concepts that were new to me. It also wrote or helped with these parts:
  - It wrote the first version of the statuses routes (`backend/routers/statuses.py`). I later extended the query that lists them.
  - It helped me work out the query for the status counts report.
  - It wrote the health check route and the connection pool settings.
- **Frontend:** AI wrote the React frontend and its unit tests. I decided on the pages, their content and the design before it wrote the code.
- **Deployment (extra credit):** AI helped me understand how to deploy to Google Cloud Run using Supabase, and gave me the steps. It also wrote the frontend Dockerfile and the Compose file. I wrote the backend Dockerfile and carried out the deployment myself.

### How I verified and modified the output

- **Backend:** I read through the AI-written code and changed it where needed. I checked explanations against the official SQLAlchemy, psycopg and PostgreSQL documentation.
- **Frontend:** I reviewed all frontend changes and tested them manually in the running app, and asked for changes when something wasn't right.