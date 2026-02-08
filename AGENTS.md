# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a React application using Vite as the build tool. It implements a Todo list application ("TaskFlow") with features for adding, completing, and deleting tasks, as well as dark mode support and local storage persistence.

## Development Commands

- **Start Development Server**: `npm run dev` (Runs Vite)
- **Build for Production**: `npm run build`
- **Preview Production Build**: `npm run preview`
- **Lint Code**: `npm run lint` (Uses ESLint)

## Code Architecture

### High-Level Structure

- **Entry Point**: `src/main.jsx` bootstraps the React application.
- **Routing**: `src/App.jsx` handles client-side routing using `react-router-dom`. Routes include:
  - `/`: `Home` - Dashboard with stats, new task input, and task list.
  - `/pending`: `PendingTasks` - Lists only incomplete tasks.
  - `/completed`: `CompletedTasks` - Lists only completed tasks.

### State Management

Global state is managed in `src/App.jsx` and passed down via props to pages and components.
Key state variables:
- `tasks`: Array of task objects (`{ id, text, info, completed }`).
- `darkMode`: Boolean for theme state.
- `text` / `info`: Controlled inputs for adding new tasks.
- `openId`: Tracks which task's details are currently expanded.

State is persisted to `localStorage` (keys: `"tasks"`, `"theme"`).

### Component Structure

- **Pages** (`src/pages/`):
  - `Home.jsx`: Main view. Contains logic for fetching motivation quotes.
  - `PendingTasks.jsx` / `CompletedTasks.jsx`: Filtered views of the task list.

- **Components** (`src/components/`):
  - `Navbar.jsx`: Navigation and theme toggle.
  - `TodoInput.jsx`: Form for creating new tasks.
  - `TodoList.jsx`: Renders the list of `TodoItem`s.
  - `TodoItem.jsx`: Individual task display with actions (complete, delete, expand info).

### Styling

- **Theme**: Dark/Light mode is implemented via a CSS class on the root container (`.app.dark` or `.app.light`).
- **Global Styles**: Defined in `src/index.css` and `src/App.css`.

## Key Features Implementation

- **Motivation Quotes**: Implemented in `Home.jsx` using `fetch("https://api.quotable.io/random")`.
- **Persistence**: `useEffect` hooks in `App.jsx` sync `tasks` and `darkMode` to `localStorage`.
