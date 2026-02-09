# React + TypeScript + Vite

## Overview
This is a simple React app built with TypeScript and Vite that fetches and displays YouTube videos based on a published date filter. It demonstrates API integration, component-based UI, and basic testing.

Thank you for the opportunity to do this task! I had fun building it and hope it meets your expectations. Please let me know if you have any questions or feedback.

## YouTube API setup (required for video fetch)
1. Create a YouTube Data API v3 key in Google Cloud Console.
2. Copy `.env.example` to `.env`.
3. Set `VITE_YOUTUBE_API_KEY` in `.env`.

The app reads the key from `import.meta.env.VITE_YOUTUBE_API_KEY` at build time.

## Running the app
1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Open `http://localhost:5173` in your browser.

## Approach
- Fetches data from YouTube’s search API and always renders up to 9 cards
- The published-date filter is applied at the API level (`publishedAfter`) so each filter returns a consistent 9 results rather than shrinking the list client-side.
- UI is componentized (`Header`, `VideoCard`, `Select`) and uses CSS modules for scoped styling. I wasn't sure if you wanted Tailwind or not, so I went with plain CSS to be safe.
- Tests cover simple, stable UI behaviors (`VideoCard` render/click and `Select` change), but not the more complex API integration or date filtering logic. With more time, I would add tests for those as well.

## Improvements with more time
- Add a keyword filter and debounce the query, plus display API error/empty states.
- Add pagination or “load more” with the YouTube `pageToken` for larger result sets.
- Add visual loading skeletons.

