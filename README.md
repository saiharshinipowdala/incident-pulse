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

```

## Setup & Installation Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm
- MongoDB Atlas account (or local MongoDB instance)

### 1. Clone the repository
```bash
git clone [https://github.com/saiharshinipowdala/incident-pulse.git](https://github.com/saiharshinipowdala/incident-pulse.git)
cd incident-pulse
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/` with:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

## Running the Application Locally

### Start the Backend
```bash
cd backend
node server.js
```

### Start the Frontend
```bash
cd frontend
npm run dev
```

## Testing & Verification
- Verified full CRUD workflows (Create, Read, Update status, Delete) on the live deployment.
- Verified data persistence across page refreshes with MongoDB Atlas.
- Verified search by title/service and filtering by status and severity.
- Cleaned up `node_modules` from Git tracking using `git rm -r --cached` to keep the repository lightweight.

### Known Limitations
- Because the backend runs on Render's free tier, cold starts after inactivity may cause an initial delay of ~30–50 seconds.
- Authentication is not included in this MVP version.

## Screenshots / Demo
- Live application preview: https://incident-pulse-six.vercel.app

## AI Development Experience (Code0 VS Code Extension)
During development, I used the **Code0 VS Code Extension** to speed up planning, implementation, debugging, and verification. I reviewed, tested, and verified all generated suggestions independently before committing.

### Specific Tasks Where Code0 Was Used
1. **Backend API & Database Setup:** Used Code0 to structure the Express.js server and Mongoose schema/connection to MongoDB Atlas. Independently verified the `/api/incidents` endpoints and confirmed database connectivity in server logs.
2. **React Dashboard Components:** Used Code0 to help scaffold the incident form, summary counters, and search/filter controls. Verified state updates and UI responsiveness in the browser.
3. **API Integration & Live Deployment:** Used Code0 to configure the Axios `baseURL` in `frontend/src/services/api.js` to connect the Vercel frontend to the Render backend. Verified end-to-end requests on the live URL.
4. **Debugging & Repository Cleanup:** Used Code0 to identify and remove accidentally tracked `node_modules` from Git history/index without deleting local files, ensuring a clean public repository.
5. **End-to-End Testing:** Used Code0 to plan test cases covering CRUD operations, status persistence across refreshes, and filtering behavior.
