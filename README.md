# IncidentPulse – Cloud & Service Outage Tracker

IncidentPulse is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application for tracking, managing, and resolving cloud and service incidents in real time.

## Live Links
- **Frontend (Vercel):** https://incident-pulse-six.vercel.app
- **Backend API (Render):** https://incident-pulse-9sm0.onrender.com/api/incidents
- **GitHub Repository:** https://github.com/saiharshinipowdala/incident-pulse

*(Note: The backend is hosted on Render's free tier, so the first request after inactivity may take ~30–50 seconds to wake up.)*

## Features & Functionality
- **Dashboard Summary Counters:** Real-time counts for Total, Open, Investigating, and Resolved incidents.
- **Create Incident:** Report new incidents with title, affected service, severity level (`Low`, `Medium`, `High`, `Critical`), and description.
- **Update Status:** Transition incidents across `Open`, `Investigating`, and `Resolved` states with persistent storage in MongoDB Atlas.
- **Delete Incident:** Remove resolved or test incidents directly from the dashboard.
- **Search & Filtering:** Search incidents by title or service, and filter by status and severity.
- **Responsive UI:** Dark-themed interface built with React and Vite.

## Technologies Used
- **Frontend:** React.js, Vite, Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **Deployment:** Vercel (Frontend), Render (Backend)
- **AI Development Tool:** Code0 VS Code Extension (`frigga.code0`)

## Application Architecture
```text
incident-pulse/
├── backend/
│   ├── server.js          # Express server, middleware & MongoDB Atlas connection
│   ├── package.json       # Backend dependencies & scripts
│   └── ...                # Routes, controllers & Mongoose models
└── frontend/
    ├── src/
    │   ├── services/
    │   │   └── api.js     # Axios instance pointing to the live Render API
    │   └── ...            # React components & styles
    ├── public/
    └── package.json       # Frontend dependencies & Vite scripts
