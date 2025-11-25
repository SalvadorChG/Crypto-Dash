# Technology Stack

## Programming Languages and Versions

### Primary Languages
- **JavaScript (ES6+)**: Modern JavaScript with ES modules
- **JSX**: React's JavaScript XML syntax for component templates
- **CSS**: Styling via index.css

### Runtime and Module System
- **Node.js**: Required for development and build processes
- **ES Modules**: `"type": "module"` in package.json enables native ES module support

## Core Technologies

### Frontend Framework
- **React 19.2.0**: Latest React version for building user interfaces
- **React DOM 19.2.0**: React rendering for web browsers
- **React Router 7.9.6**: Client-side routing and navigation

### Build System and Development Tools
- **Vite 7.2.4**: Next-generation frontend build tool
  - Fast HMR (Hot Module Replacement)
  - Optimized production builds
  - Native ES modules support
  - Plugin: `@vitejs/plugin-react 5.1.1` for React Fast Refresh

### Code Quality Tools
- **ESLint 9.39.1**: JavaScript linting and code quality
  - `@eslint/js 9.39.1`: Core ESLint configuration
  - `eslint-plugin-react-hooks 7.0.1`: React Hooks linting rules
  - `eslint-plugin-react-refresh 0.4.24`: React Fast Refresh linting
  - `globals 16.5.0`: Global variables definitions

### Type Support (Development)
- **@types/react 19.2.5**: TypeScript type definitions for React
- **@types/react-dom 19.2.3**: TypeScript type definitions for React DOM
- Note: Project uses JavaScript, but type definitions support IDE intellisense

## External APIs and Services

### CoinGecko API
- **Purpose**: Cryptocurrency market data provider
- **Endpoints Used**:
  - Markets endpoint: `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd`
  - Coin details endpoint: `https://api.coingecko.com/api/v3/coins`
- **Configuration**: API URLs stored in `.env` file as `VITE_API_URL` and `VITE_COIN_API_URL`

## Development Commands

### Available Scripts
```bash
# Start development server with HMR
npm run dev

# Build production-ready application
npm run build

# Run ESLint to check code quality
npm run lint

# Preview production build locally
npm run preview
```

### Development Workflow
1. **Development**: `npm run dev` starts Vite dev server (typically on http://localhost:5173)
2. **Linting**: `npm run lint` checks code against ESLint rules
3. **Building**: `npm run build` creates optimized production bundle in `dist/` directory
4. **Preview**: `npm run preview` serves the production build for testing

## Configuration Files

### Vite Configuration (vite.config.js)
- Minimal configuration with React plugin enabled
- Uses default Vite settings for optimal performance

### ESLint Configuration (eslint.config.js)
- Modern flat config format
- React-specific rules and hooks validation
- React Refresh compatibility

### Environment Variables (.env)
- `VITE_API_URL`: Main cryptocurrency markets API endpoint
- `VITE_COIN_API_URL`: Individual coin details API endpoint
- Accessed in code via `import.meta.env.VITE_*`

## Browser Compatibility
- Modern browsers supporting ES6+ features
- Vite automatically handles browser compatibility during build
- No explicit polyfills configured (relies on modern browser features)
