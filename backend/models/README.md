# IncidentPulse — Cloud & Service Outage Tracker

A full-stack MERN application built for the Frigga Cloud Software Developer Intern technical assessment. It lets teams log, track, filter, update, and resolve cloud service incidents.

## Tech Stack
- **Frontend:** React (Vite), Axios, Lucide React, Custom CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)

## Features
- Create, view, search, filter (status & severity), update status, and delete incidents
- Live counters (Total, Open, Investigating, Resolved)
- REST API with MVC structure (`models/`, `controllers/`, `routes/`)

## Local Setup
- **Backend:** `cd backend && npm install && npm run dev` (requires `MONGO_URI` in `backend/.env`)
- **Frontend:** `cd frontend && npm install && npm run dev`

## AI Tool Usage
- **CodeZero (VS Code):** Used inside VS Code for workspace assistance and scaffolding.
- **Debugging:** Resolved Mongoose model export, Express route wiring, and DNS resolution (`querySrv ECONNREFUSED`) using `dns.setServers`.