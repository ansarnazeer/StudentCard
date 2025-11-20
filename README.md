# Student Directory Portal

A React (Vite) app showcasing a student directory with reusable components, nested skill lists, and conditional rendering.

## Features
- Separate `StudentCard` component
- Lists for Active Students and Alumni rendered using `map()`
- Each card shows student info and uses `isActive` for an Active/Inactive badge
- Directory statistics: total students, active vs alumni count, most common skill
- Simple responsive styling

## Files
- `src/components/StudentCard.jsx` - Reusable component
- `src/data/students.js` - Sample data arrays: `activeStudents` and `alumni`
- `src/App.jsx` - Main app and rendering logic
- `src/styles/index.css` - Basic styling

## GitHub Repository
- Add your repo link here: **[your-github-link]**

## Live Deployment
- Add your Vercel/Netlify link here: **[your-deployment-link]**

## Run locally
1. Clone the repository
2. `npm install`
3. `npm run dev`
4. Open http://localhost:5173

## Notes
- Make sure each list item uses a unique `key` (rollNumber is used in this example)
- Remove `node_modules` before compressing for submission
