# Development Guidelines

## Code Quality Standards

### File Formatting and Structure
- **File Extensions**: Use `.jsx` for all React component files (5/5 files analyzed)
- **Line Spacing**: Minimal blank lines between logical sections
- **Indentation**: 2-space indentation consistently used throughout
- **Semicolons**: Optional semicolons - used inconsistently (present in some statements, absent in others)
- **Quotes**: Double quotes for strings and JSX attributes

### Naming Conventions
- **Components**: PascalCase with descriptive names (e.g., `CoinCard`, `FilterInput`, `HomePage`)
- **Component Files**: Match component name exactly (e.g., `CoinCard.jsx` exports `CoinCard`)
- **Page Components**: Suffix with "Page" (e.g., `HomePage`, `AboutPage`, `CoinDetailsPage`)
- **Props**: camelCase for prop names (e.g., `onFilterChange`, `sortBy`, `setLimit`)
- **State Variables**: camelCase descriptive names (e.g., `coins`, `loading`, `error`, `filter`)
- **Constants**: UPPER_SNAKE_CASE for environment variables (e.g., `API_URL`)
- **Event Handlers**: Prefix with "on" for callback props (e.g., `onFilterChange`, `onSortChange`)

### Import Organization
Standard import order observed across all files:
1. React core imports first (`react`, `react-dom`)
2. Third-party libraries (`react-router`)
3. Local components (relative imports)
4. Constants and environment variables last

Example pattern:
```jsx
import { useState, useEffect } from "react"
import { Routes, Route } from 'react-router'
import Header from "./components/Header"
import HomePage from "./pages/home"
const API_URL = import.meta.env.VITE_API_URL
```

### Export Pattern
- **Default Exports**: All components use default exports (5/5 files)
- **Export Location**: Always at the end of the file
- **Format**: `export default ComponentName;`

## Component Architecture Patterns

### Functional Components with Hooks
All components use modern functional component pattern with hooks (100% adoption):

```jsx
const ComponentName = (props) => {
  const [state, setState] = useState(initialValue);
  
  useEffect(() => {
    // side effects
  }, [dependencies]);
  
  return (/* JSX */);
};

export default ComponentName;
```

### Component Types and Responsibilities

#### Page Components (Container Pattern)
- Manage data fetching and state
- Handle side effects with useEffect
- Pass data down to presentational components
- Located in `/pages` directory

Example from `coin-details.jsx`:
```jsx
const CoinDetailsPage = () => {
  const {id} = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoin = async () => {
      // API call logic
    };
    if(id) fetchCoin();
  }, [id]);

  return (/* JSX with conditional rendering */);
}
```

#### Presentational Components
- Receive data via props
- Focus on UI rendering
- Minimal or no state management
- Located in `/components` directory

Example from `FilterInput.jsx`:
```jsx
const FilterInput = ({filter, onFilterChange}) => {
  return (
    <div className="filter">
      <input 
        type="text" 
        value={filter} 
        placeholder="Filter coins by name or symbol"
        onChange={(e) => onFilterChange(e.target.value)}
      />
    </div>
  );
}
```

### Props Destructuring Pattern
- **Inline Destructuring**: Always destructure props in function parameters (5/5 components)
- **Multi-line Format**: When many props, format vertically for readability

```jsx
const HomePage = ({
    coins, 
    filter, 
    setFilter, 
    limit,
    setLimit,
    sortBy,
    setSortBy,
    loading,
    error
}) => {
  // component logic
}
```

## State Management Patterns

### Local State with useState
Standard pattern for component state (observed in 4/5 files):

```jsx
const [data, setData] = useState(initialValue);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

### State Lifting Pattern
- State managed in parent component (`App.jsx`)
- Passed down with setter functions to child components
- Enables shared state across multiple components

Example from `App.jsx`:
```jsx
const [limit, setLimit] = useState(10);
const [filter, setFilter] = useState('');

// Passed to HomePage
<HomePage 
  limit={limit}
  setLimit={setLimit}
  filter={filter}
  setFilter={setFilter}
/>
```

## Data Fetching Patterns

### Async/Await with Try-Catch-Finally
Standard error handling pattern (100% of API calls):

```jsx
useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await fetch(url, {
        headers: {
          'Accept': 'application/json'
        }
      });
      if(!res.ok) {
        if(res.status === 429) {
          throw new Error('Rate limit exceeded. Please wait a moment.');
        }
        throw new Error(`Failed to fetch data: ${res.status}`);
      }
      const data = await res.json();
      setData(data);
    } catch (err) {
      setError(err.message);
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, [dependencies]);
```

### API Integration Best Practices
1. **Environment Variables**: Use `import.meta.env.VITE_*` for API URLs
2. **Headers**: Always include `'Accept': 'application/json'`
3. **Status Checking**: Explicitly check `res.ok` before parsing
4. **Rate Limit Handling**: Special case for 429 status codes
5. **Error Logging**: Console.error for debugging alongside user-facing errors
6. **Conditional Execution**: Guard clauses (e.g., `if(id) fetchData()`)

## Conditional Rendering Patterns

### Loading and Error States
Consistent pattern across all data-fetching components:

```jsx
{loading && <p>Loading...</p>}
{error && <div className="error">{error}</div>}
{data && (
  // render data
)}
```

### Ternary Operators for Conditional Content
```jsx
{filteredCoins.length > 0 ? (
  filteredCoins.map((coin) => <CoinCard key={coin.id} coin={coin}/>)
) : (
  <p>No matching coins</p>
)}
```

### Conditional CSS Classes
```jsx
<p className={coin.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}>
  {coin.price_change_percentage_24h.toFixed(2)} %
</p>
```

## Routing Patterns

### React Router Setup
Application-level router configuration in `main.jsx`:

```jsx
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

### Route Definition Pattern
Routes defined in `App.jsx` using Routes and Route components:

```jsx
<Routes>
  <Route path="/" element={<HomePage {...props} />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/coin/:coinId" element={<CoinDetailsPage />} />
  <Route path="*" element={<NotFoundPage/>} />
</Routes>
```

### Dynamic Routing with useParams
```jsx
import { useParams } from "react-router";

const CoinDetailsPage = () => {
  const {id} = useParams();
  // use id in API calls
}
```

### Navigation with Link Component
```jsx
import { Link } from "react-router";

<Link to={`/coin/${coin.id}`}>
  {/* content */}
</Link>
```

## Data Transformation Patterns

### Array Methods Chaining
Common pattern for filtering and sorting (observed in `home.jsx`):

```jsx
const filteredCoins = coins
  .filter((coin) => {
    return (
      coin.name.toLowerCase().includes(filter.toLowerCase()) || 
      coin.symbol.toLowerCase().includes(filter.toLowerCase())
    );
  })
  .slice()
  .sort((a, b) => {
    switch (sortBy) {
      case 'market_cap_desc': 
        return b.market_cap - a.market_cap;
      case 'price_desc':
        return b.current_price - a.current_price;
      // more cases...
    }
  });
```

### Safe Property Access with Optional Chaining
```jsx
<p>Symbol: {coin.symbol?.toUpperCase()}</p>
<p>Price: ${coin.market_data?.current_price?.usd?.toLocaleString()}</p>
```

### Number Formatting
- **Currency**: `toLocaleString()` for readable number formatting
- **Percentages**: `toFixed(2)` for decimal precision
- **Text Transform**: `toUpperCase()` for symbols

## JSX and Rendering Patterns

### Fragment Usage
Use React fragments to avoid unnecessary wrapper divs:
```jsx
return (
  <>
    <Header />
    <Routes>
      {/* routes */}
    </Routes>
  </>
);
```

### List Rendering with Keys
Always use unique keys when mapping arrays:
```jsx
{filteredCoins.map((coin) => (
  <CoinCard key={coin.id} coin={coin}/>
))}
```

### Inline Event Handlers
For simple callbacks, use inline arrow functions:
```jsx
<input 
  onChange={(e) => onFilterChange(e.target.value)}
/>
```

## ESLint Configuration Standards

### Modern Flat Config Format
Project uses ESLint 9+ flat config pattern:

```javascript
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    // configuration
  },
])
```

### Enabled Rules
- **React Hooks**: Enforces Rules of Hooks
- **React Refresh**: Ensures Fast Refresh compatibility
- **Unused Variables**: Custom rule allowing uppercase constants: `{ varsIgnorePattern: '^[A-Z_]' }`

## Development Best Practices

### React Best Practices
1. **StrictMode**: Always wrap app in StrictMode for development warnings
2. **Dependency Arrays**: Always specify useEffect dependencies
3. **Key Props**: Use stable, unique keys for list items (coin.id)
4. **Controlled Components**: All form inputs are controlled with value and onChange

### Performance Considerations
1. **Conditional Fetching**: Guard API calls with conditional checks
2. **Pagination**: Use limit parameter to control data volume
3. **Client-Side Filtering**: Filter and sort on already-fetched data

### Error Handling Philosophy
1. **User-Friendly Messages**: Convert technical errors to readable messages
2. **Graceful Degradation**: Show partial UI even when errors occur
3. **Developer Feedback**: Console logging for debugging
4. **Specific Error Cases**: Handle rate limiting separately from general errors

### Code Organization Principles
1. **Single Responsibility**: Each component has one clear purpose
2. **Separation of Concerns**: Pages handle logic, components handle presentation
3. **DRY Principle**: Reusable components for repeated UI patterns
4. **Colocation**: Related files grouped in logical directories
