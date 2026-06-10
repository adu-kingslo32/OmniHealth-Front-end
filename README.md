# OmniHealth Frontend

React + Tailwind CSS frontend for the OmniHealth multi-tenant hospital booking system.

---

## Project Structure

```
omnihealth-frontend/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── api/
│   │   └── api.js              # Axios instance — connect to your backend here
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Logo.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── HospitalsSection.jsx
│   │   ├── CTABanner.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── LandingPage.jsx     # Assembles all sections
│   ├── App.jsx                 # Router — add new routes here
│   ├── index.js                # React entry point
│   └── index.css               # Tailwind directives + global CSS
├── .env.example                # Copy to .env and set your API URL
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

---

## Prerequisites

Make sure you have:
- **Node.js** v16 or higher → https://nodejs.org
- **npm** v8 or higher (comes with Node)

Check your versions:
```bash
node -v
npm -v
```

---

## Step-by-Step: Running the Frontend

### 1. Extract the zip
```bash
unzip omnihealth-frontend.zip
cd omnihealth-frontend
```

### 2. Install dependencies
```bash
npm install
```
This installs React, React Router, Tailwind CSS, and all other packages listed in `package.json`.

### 3. Set up your environment file
```bash
cp .env.example .env
```
Open `.env` and set your backend URL:
```
REACT_APP_API_BASE_URL=http://localhost:5000/api
```
Change the port/URL to match wherever your Express backend is running.

### 4. Start the development server
```bash
npm start
```
The app opens at **http://localhost:3000** in your browser automatically.

---

## Building for Production

```bash
npm run build
```
Creates an optimised `build/` folder. Deploy its contents to any static host
(Nginx, Apache, Vercel, Netlify, etc.).

---

## Connecting to Your Backend

All API calls go through `src/api/api.js`.

**Example — fetch hospitals list:**
```jsx
import { useEffect, useState } from 'react';
import api from '../api/api';

function HospitalList() {
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    api.get('/hospitals').then(({ data }) => setHospitals(data));
  }, []);

  return hospitals.map(h => <div key={h.id}>{h.name}</div>);
}
```

**Example — login and store JWT:**
```jsx
const handleLogin = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  localStorage.setItem('omni_token', data.token);
  // redirect to dashboard
};
```

The Axios instance automatically attaches the stored token as
`Authorization: Bearer <token>` on every subsequent request.

---

## Adding New Pages / Routes

1. Create your page in `src/pages/`, e.g. `src/pages/Dashboard.jsx`
2. Open `src/App.jsx` and uncomment / add a route:

```jsx
import Dashboard from './pages/Dashboard';

<Route path="/dashboard" element={<Dashboard />} />
```

---

## Tech Stack

| Layer        | Technology                      |
|--------------|---------------------------------|
| UI framework | React 18                        |
| Routing      | React Router v6                 |
| Styling      | Tailwind CSS v3                 |
| HTTP client  | Axios (via `src/api/api.js`)    |
| Fonts        | Clash Display + Instrument Sans |
| Build tool   | Create React App (react-scripts)|
