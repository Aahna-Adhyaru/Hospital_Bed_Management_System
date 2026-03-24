# MediGrid — Hospital Bed Availability System

> **Frontend Application Development** · React + Vite + Tailwind CSS + Chart.js

A professional, real-time Hospital Bed Availability System UI built as part of a Frontend Application Development project.

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Visit **http://localhost:5173** — you'll see the MediGrid landing page with two module buttons.

---

## 📦 Packages Required

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.2.0 | Core UI library |
| `react-dom` | ^18.2.0 | DOM rendering |
| `react-router-dom` | ^6.22.0 | Client-side routing |
| `chart.js` | ^4.4.0 | Dashboard charts |
| `react-chartjs-2` | ^5.2.0 | React wrapper for Chart.js |
| `lucide-react` | ^0.344.0 | Icon library |
| `tailwindcss` | ^3.4.1 | Utility-first CSS |
| `vite` | ^5.1.0 | Build tool & dev server |
| `@vitejs/plugin-react` | ^4.2.1 | React Vite plugin |
| `autoprefixer` | ^10.4.17 | CSS autoprefixer |
| `postcss` | ^8.4.35 | CSS processing |

---

## 🗂️ Project Structure

```
medigrid/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── App.jsx                        # Root router
    ├── main.jsx                       # Entry point
    ├── index.css                      # Global styles + Tailwind
    ├── context/
    │   └── ThemeContext.jsx           # Light/Dark theme state
    ├── data/
    │   └── hospitals.js              # Dummy hospital data
    ├── components/
    │   ├── Navbar.jsx                # Shared navigation bar
    │   ├── HospitalCard.jsx          # Reusable hospital card
    │   ├── SearchBar.jsx             # Search input component
    │   ├── StatusIndicator.jsx       # Green/Yellow/Red status badge
    │   ├── MapPlaceholder.jsx        # Map section placeholder
    │   └── ThemeToggle.jsx           # Dark/Light toggle button
    ├── layouts/
    │   ├── UserLayout.jsx            # User module wrapper
    │   └── HospitalLayout.jsx        # Hospital admin wrapper
    └── pages/
        ├── LandingPage.jsx           # Home with two module buttons
        ├── user/
        │   ├── UserHome.jsx          # Search + hospital grid
        │   ├── HospitalList.jsx      # Full list with grid/list view
        │   └── HospitalDetail.jsx    # Individual hospital details
        └── hospital/
            ├── HospitalLogin.jsx     # Login UI (no auth logic)
            ├── HospitalDashboard.jsx # Stats + Chart.js charts
            ├── UpdateBedAvailability.jsx  # Bed count form
            ├── BedStatusManagement.jsx    # Editable bed table
            └── ActivityLog.jsx            # Timeline of updates
```

---

## 🎨 Features

### User Module
- **Home** — Search by city, bed-type filters, hospital cards, map placeholder, live status
- **Hospital List** — Grid/list toggle, city filter, search, pagination-ready
- **Hospital Detail** — Circular progress charts, bed breakdown, contact info, map, quick actions

### Hospital Module
- **Dashboard** — Stat cards, donut charts per bed type, weekly line chart (Chart.js)
- **Update Beds** — +/− input controls with live progress bars and warning alerts
- **Bed Status** — Inline-editable table with per-ward status indicators
- **Activity Log** — Vertical timeline with type badges (Update / Alert / Info)

### UI
- ✅ Light / Dark theme toggle on **every page**
- ✅ Fully **responsive** — Mobile, Tablet, Desktop
- ✅ Smooth animations and micro-interactions
- ✅ Professional typography (Syne + DM Sans + DM Mono)
- ✅ Grid backgrounds, ambient blobs, glassmorphism accents
- ✅ Status colors: Green (available), Yellow (limited), Red (full)

---

## 🏥 Demo Data

8 hospitals pre-loaded across Ahmedabad, Surat, Rajkot, and Vadodara — see `src/data/hospitals.js`.

---

## 🔌 Backend Integration

All pages are structured with clear separation of concerns. Replace static data in `src/data/hospitals.js` with API calls using `fetch` or `axios`. State management is done with React `useState` — ready for `useEffect`-based data fetching.

---

**Built with React 18 · Vite 5 · Tailwind CSS 3 · Chart.js 4**
