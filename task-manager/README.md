# Task Manager

A complete React Task Manager application built with Vite, React Router v6+, Context API, and custom hooks.

## Features

- **Authentication**: Mock login with localStorage persistence
- **Task Management**: CRUD operations (Create, Read, Update, Delete)
- **API Integration**: Fetches initial tasks from [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos)
- **Filter & Search**: Filter by status (all/pending/completed), search by title with debouncing
- **Protected Routes**: Dashboard and Tasks require authentication

## Tech Stack

- React 19 (functional components + hooks)
- Vite
- React Router v6+
- Context API
- Custom Hooks (useFetch, useLocalStorage, useDebounce, useTasks)

## Project Structure

```
src/
  components/     # Reusable UI components
  pages/          # Route pages
  context/        # AuthContext, TasksContext
  hooks/          # Custom hooks
  routes/         # App routes, ProtectedRoute
  utils/          # API helpers, constants
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Routes

| Route | Description | Protected |
|-------|-------------|-----------|
| `/login` | Login page | No |
| `/dashboard` | Dashboard overview | Yes |
| `/tasks` | Tasks list with add/edit/delete | Yes |
| `/tasks/:id` | Task detail view | Yes |
| `*` | 404 Not Found | No |

## Mock Authentication

- Enter any username and password to log in
- Auth state persists in localStorage
- Logout clears the session

## Custom Hooks

- **useFetch(url, options)**: Fetches data, returns `{ data, loading, error, refetch }`
- **useLocalStorage(key, initialValue)**: Persists state to localStorage
- **useDebounce(value, delay)**: Debounces a value (e.g., for search input)
- **useTasks()**: Encapsulates task CRUD, filter, and search logic
