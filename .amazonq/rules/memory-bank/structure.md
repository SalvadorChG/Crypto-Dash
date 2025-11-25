# Project Structure

## Directory Organization

```
crypto-dash/
├── .amazonq/rules/memory-bank/    # Amazon Q documentation and rules
├── public/                         # Static assets
│   ├── favicon.ico
│   └── vite.svg
├── src/                           # Source code
│   ├── assets/                    # Application assets (images, icons)
│   │   └── react.svg
│   ├── components/                # Reusable React components
│   │   ├── CoinCard.jsx          # Individual coin display component
│   │   ├── FilterInput.jsx       # Search/filter input component
│   │   ├── Header.jsx            # Application header
│   │   ├── LimitSelector.jsx     # Results limit selector
│   │   └── SortSelector.jsx      # Sorting options component
│   ├── pages/                     # Page-level components (routes)
│   │   ├── about.jsx             # About page
│   │   ├── coin-details.jsx      # Individual coin details page
│   │   ├── home.jsx              # Home/main listing page
│   │   └── not-found.jsx         # 404 error page
│   ├── App.jsx                    # Main application component with routing
│   ├── index.css                  # Global styles
│   └── main.jsx                   # Application entry point
├── .env                           # Environment variables (API URLs)
├── .gitignore                     # Git ignore rules
├── eslint.config.js               # ESLint configuration
├── index.html                     # HTML entry point
├── package.json                   # Project dependencies and scripts
├── README.md                      # Project documentation
└── vite.config.js                 # Vite build configuration
```

## Core Components and Relationships

### Application Architecture
The application follows a standard React SPA (Single Page Application) architecture with client-side routing:

1. **Entry Point Flow**
   - `index.html` → `main.jsx` → `App.jsx`
   - Vite serves the application and handles HMR (Hot Module Replacement)

2. **Routing Structure**
   - `App.jsx` manages all application routes using react-router
   - Page components in `/pages` directory handle different routes
   - Dynamic routing for individual coin details (`/coin/:id`)

3. **Component Hierarchy**
   ```
   App.jsx (Router)
   ├── Header.jsx (Navigation)
   └── Pages
       ├── home.jsx (Main listing)
       │   ├── FilterInput.jsx
       │   ├── SortSelector.jsx
       │   ├── LimitSelector.jsx
       │   └── CoinCard.jsx (multiple instances)
       ├── coin-details.jsx (Detail view)
       ├── about.jsx
       └── not-found.jsx
   ```

## Architectural Patterns

### Component Organization
- **Pages**: Route-level components that fetch data and manage page state
- **Components**: Reusable UI components that receive props and handle specific UI concerns
- **Separation of Concerns**: Clear distinction between page logic and reusable components

### Data Flow Pattern
- **API Integration**: Pages fetch data directly from CoinGecko API
- **State Management**: Local component state using React hooks (useState, useEffect)
- **Props Down**: Data flows from parent pages to child components via props
- **Environment Configuration**: API URLs stored in `.env` file and accessed via `import.meta.env`

### Routing Pattern
- **Client-Side Routing**: React Router for navigation without page reloads
- **Dynamic Routes**: URL parameters for coin-specific pages
- **404 Handling**: Catch-all route for non-existent pages

### Error Handling Pattern
- **Try-Catch Blocks**: Async operations wrapped in error handling
- **Loading States**: Boolean flags to show loading indicators
- **Error States**: Error messages stored in state and displayed to users
- **Rate Limit Detection**: Specific handling for API rate limiting (429 status)
