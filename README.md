# Book Tracker

A simple web app to search for books and view their information,
using the Open Library API.

🔗 Live demo: https://book-tracker-nine-ashy.vercel.app/

## Features

- Search books by keyword (title, author, etc.)
- Show book title, author, publish year, and cover image
- Loading message while fetching data
- Error message when the API request fails

## Tech Stack

- React
- TypeScript
- Vite
- Open Library API

## What I Learned

- Managing state with `useState` (books, loading, error, search input)
- Fetching data with `useEffect` and controlling when it runs
  with the dependency array
- Using `fetch` and `async/await` to call an external API
- Handling errors with `try / catch / finally`
- Separating API data types from my app's data types in TypeScript
- Using controlled inputs and form submit in React

## Getting Started

npm install
npm run dev

## Future Plans

- Save books to a reading list
- Keep the reading list with localStorage
- Show where to read or buy each book
