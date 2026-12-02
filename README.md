# PickPlaces - Frontend

React (Vite) app. Pick a user, choose places you want to visit and see the available places sorted by distance
to your location. The data comes from the backend API.

## Run locally

1. Start the backend (http://localhost:3000)
2. `npm install`
3. `npm run dev`

The backend URL is read from `VITE_API_URL` (see `.env.example`). If it is not set, `http://localhost:3000` is used.

To test another location, simulate it in the browser dev tools and reload the page.

## Deploy on Vercel

1. Upload this project to a GitHub repo.
2. In Vercel: Add New > Project > import the repo (Vite is detected automatically).
3. Before deploying, add the environment variable `VITE_API_URL` = the Render backend URL (`https://...onrender.com`, no `/` at the end).
4. Deploy.

If the backend URL changes, update the variable and redeploy: Vite reads it when the app is built.
