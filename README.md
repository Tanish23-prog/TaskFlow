# TaskFlow

TaskFlow is a responsive, local-first productivity dashboard for managing personal and work tasks. It runs entirely in the browser.

## Features

- Dashboard with live task counts and completion progress
- Create, edit, delete, and complete tasks
- Search by title, filter by status and priority, and sort by due date or priority
- Due dates, categories, priority badges, and overdue indicators
- Browser storage persistence and responsive navigation
- Accessible form labels, keyboard-friendly dialogs, and action feedback

The first visit includes six editable example tasks. All dashboard metrics are calculated from the current task collection. Deleting every task leaves the workspace empty on refresh.

## Technology

React, JavaScript, Vite, Tailwind CSS, and Lucide React. No backend or account is required.

## Getting started

Install Node.js 20.19+ or 22.12+ and npm, then run the following commands from the project directory.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build, run the following commands.

```sh
npm run build
npm run preview
```

## Project structure

```text
src/
  components/       Navigation, dashboard sections, task list, and dialogs
  hooks/useTasks.js Task state and browser persistence
  utils/            Task validation, date formatting, and filtering
  App.jsx           Application navigation and interaction state
  main.jsx          React entry point
  index.css         Dashboard styles and responsive layouts
```

Tasks are stored in LocalStorage for the current browser and origin. Clearing browser data removes the saved workspace. If storage is unavailable, TaskFlow displays a warning and keeps changes in memory for the current session.
