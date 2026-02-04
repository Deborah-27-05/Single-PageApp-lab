# React Portfolio Platform (SPA)

A single-page application built with React that allows a creative agency (or individual) to showcase projects in a modern, responsive, and dynamic portfolio. Users can add new projects, search through existing ones, and view project details seamlessly without page reloads.

---

## Features

- **Project Listing** – Displays a dynamic list of portfolio projects
-  **Add New Projects** – Users can add projects using a controlled form
-  **Search Functionality** – Instantly filter projects by title
-  **Responsive Design** – Adapts smoothly to different screen sizes
-  **Unit Testing** – Core interactions tested with React Testing Library
-  **Component-Based Architecture** – Clean, maintainable React structure

---

##  Application Architecture

The application follows a unidirectional data flow:

- State is centralized in the `App` component
- Child components receive data and callbacks via props
- Controlled components are used for all form inputs
- Filtering logic is handled at render time to avoid mutating state

This approach ensures predictable behavior, easier debugging, and improved testability.

---


- **App**: Manages global state (projects, search term)
- **Header/SearchBar**: Handles project filtering
- **ProjectForm**: Adds new projects
- **ProjectList**: Renders filtered projects
- **ProjectCard**: Displays individual project details

---
# Component Hierachy
 
src
├── App.jsx                ← Main parent component (state lives here)
├── components
│   ├── Header.jsx         ← Displays title / intro
│   ├── ProjectCard.jsx   ← Reusable project display 
│   ├── ProjectForm.jsx   ← Add new projects (event handling + state)
│   ├── ProjectList.jsx   ← Renders list of projects
│   ├── SearchBar.jsx     ← Filters projects
│   └── tests
│       └── App.test.jsx  ← Unit tests (optional but good)
├── main.jsx               ← App entry point
└── styles
    └── App.css            ← Styling
# Technologies Used
CSS3 
REACT 19.2.0
JavaScript (ES6+)
 VITE 7.2.4
Git&Github
JSX (HTML inside JavaScript)

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm 

### Installation

```bash
git clone git@github.com:Deborah-27-05/Single-PageApp-lab.git
cd Single-PageApp-lab.git
npx create @latestvite
npm install
npm run dev
npm test


