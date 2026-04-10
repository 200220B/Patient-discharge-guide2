# 🧭 Discharge Compass
### Patient Discharge Instruction Simplifier

> Simple. Clear. Safe. — Helping patients understand their discharge instructions within 30 seconds.

---

## ✨ Features

- **Authentication** — Login / Signup with role-based access (Doctor, Nurse, Patient)
- **Doctor/Nurse Dashboard** — Stats cards, recent discharges, create new discharge
- **Patient Dashboard** — View personal discharge summaries
- **Split-View Form** — Patient details on left, clinical info on right
- **Smart Simplification** — Medical jargon converted to plain language automatically
- **Visual Mode** — Icon-based card view for better readability
- **Multi-Language** — English ↔ Kannada toggle (with English fallback)
- **Teach-Back** — 3-question understanding check with confirmation
- **Input Validation** — Letters-only, numbers-only, required field checks
- **Print Support** — Clean print layout for discharge sheets

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start the backend server
```bash
node server.js
# Server runs at http://localhost:3001
```

### 3. Open the app
Open `index.html` in your browser directly, **or** serve it:
```bash
npx serve .
# Then visit http://localhost:3000
```

> **Note:** The browser must be able to reach `localhost:3001` for API calls to work.  
> If you open `index.html` via `file://`, the Babel CDN may be blocked — use a local server instead.

---

## 🔐 Demo Accounts

| Role    | Email               | Password    |
|---------|---------------------|-------------|
| Doctor  | doctor@demo.com     | doctor123   |
| Nurse   | nurse@demo.com      | nurse123    |
| Patient | patient@demo.com    | patient123  |

---

## 📁 File Structure

```
discharge-compass/
├── index.html       ← Main HTML shell + all CSS styles
├── app.js           ← React UI (auth, dashboard, form, output)
├── server.js        ← Express backend (auth, discharge API)
├── package.json     ← Node.js dependencies
└── README.md        ← This file
```

---

## 🛠 API Endpoints

| Method | Endpoint                    | Auth | Description                      |
|--------|-----------------------------|------|----------------------------------|
| POST   | `/signup`                   | No   | Register a new user              |
| POST   | `/login`                    | No   | Authenticate, get JWT token      |
| POST   | `/generate-discharge`       | Yes  | Create a discharge record        |
| GET    | `/records`                  | Yes  | List records (role-filtered)     |
| GET    | `/records/:id`              | Yes  | Get single record                |
| PATCH  | `/records/:id/understood`   | Yes  | Mark patient as understood       |
| GET    | `/stats`                    | Yes  | Dashboard statistics             |

---

## 🎨 Design System

| Token       | Value     | Usage              |
|-------------|-----------|--------------------|
| Primary     | #1D4ED8   | Trust, actions     |
| Secondary   | #16A34A   | Health, success    |
| Accent      | #DC2626   | Warnings, errors   |

Fonts: **DM Serif Display** (headings) + **Plus Jakarta Sans** (body)

---

## 🔧 Tech Stack

- **Frontend:** React 18 (CDN), Tailwind CSS (CDN), Babel Standalone
- **Backend:** Node.js, Express.js, bcryptjs, jsonwebtoken

---

## 📌 Notes

- Data is stored **in memory** on the server — restarting `server.js` clears all records (except demo users).
- For production, replace in-memory arrays with a real database (PostgreSQL, MongoDB, etc.).
- JWT secret should be stored in an environment variable in production.

---

*Built with ❤️ for healthcare accessibility.*
