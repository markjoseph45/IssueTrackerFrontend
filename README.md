# Issue Tracker — React Frontend

A modern React-based frontend for the Issue Intake & Smart Summary System. Provides a clean, responsive interface to submit, view, filter, and manage support issues with live escalation timers and AI-generated summaries.

---

## 🚀 Features

- ✅ **Dashboard** with real-time issue statistics (total, open, critical, escalated)
- ✅ **Create, view, edit** issues with full validation
- ✅ **Smart filters** — by status, priority, category
- ✅ **AI summary display** — shows auto-generated summary and suggested action
- ✅ **Bootstrap 5 UI** — clean, modern, professional look
- ✅ **React Router** — fast client-side navigation without page reloads

## 📋 Requirements

- **Node.js** ≥ 18 (LTS recommended)
- **npm** ≥ 9 (comes with Node.js)
- **Issue Tracker Laravel API** running at `http://localhost:8000`
  ([Backend Repo](https://github.com/markjoseph45/IssueTrackerAPI))


## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/markjoseph45/IssueTrackerFrontend.git
cd IssueTrackerFrontend

2. Install Dependencies
npm install

This installs:
react & react-dom
react-router-dom — client-side routing
react-bootstrap & bootstrap — UI components
bootstrap-icons — icon set

3. Configure API Base URL in Utilities/HTTPClient/Axios.js
axios.defaults.baseURL = 'http://localhost:8000/api/'

4. Start the Development Server
npm start


#Testing the App
1. Make sure the Laravel API is running:
cd ../IssueTrackerAPI
php artisan serve

2. Start the React app:
npm start

3. Navigate to http://localhost:3000

4. Try these actions:
View the dashboard with seeded sample issues
Click + New Issue to create one
Filter by priority: "critical" to see escalated items
Click an issue to see details
Edit an issue and change its status