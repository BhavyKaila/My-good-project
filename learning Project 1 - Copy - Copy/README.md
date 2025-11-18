# Dashboard Project - Modular Architecture

A fully modularized dashboard application with Clock, Weather, and To-Do features. Built with ES6 modules for JavaScript and component-based CSS organization.

## Project Structure

```
learning Project 1 - Copy - Copy/
├── index.html              # Main HTML entry point
├── script.js               # ES module entry point (imports all feature modules)
├── style.css               # CSS entry point (imports all component stylesheets)
├── assets/                 # Images and media assets
│   └── images/
├── modules/                # JavaScript feature modules
│   ├── tabs.js            # Tab switching logic
│   ├── clock.js           # Clock functionality
│   ├── weather.js         # Weather API integration
│   └── todo.js            # To-Do list management
└── css/                    # Component stylesheets
    ├── base.css           # Global styles, fonts, resets
    ├── clock.css          # Clock component styles
    ├── weather.css        # Weather component styles
    ├── todo.css           # To-Do component styles
    └── responsive.css     # All media queries and responsive tweaks
```

## Features

### 🕐 Clock
- Real-time analog and digital clock display
- Smooth hand animations with RAF (requestAnimationFrame)
- Number glow effect synchronized with seconds
- Responsive vertical layout on mobile

### 🌤️ Weather
- City-based weather lookup via OpenWeather API
- Displays temperature, humidity, and wind speed
- Error handling with user-friendly messages
- Smooth transitions and animations

### ✅ To-Do List
- Add, edit, and delete tasks
- Mark tasks as complete with custom checkbox
- Progress bar tracking completion percentage
- LocalStorage persistence
- Smooth slide-in/fade-out animations

### 📱 Mobile Responsive
- Desktop: All features visible side-by-side
- Mobile (< 900px): Tab navigation between features
- Extra responsive modes for screens < 450px and landscape

## How It Works

### Module System

**JavaScript Modules** (`modules/*.js`):
- Each feature has its own module with a single `init()` function
- Modules are lazy-initialized on `DOMContentLoaded`
- No global state; all DOM elements queried locally within each module
- Example: `modules/clock.js` exports `initClock()` function

**CSS Modules** (`css/*.css`):
- `style.css` acts as the single entry point
- All component styles are imported via `@import` statements
- Media queries centralized in `responsive.css`
- Eliminates duplicate CSS and improves maintainability

### Initialization Flow

```
1. Browser loads index.html
2. <script type="module" src="script.js"> executes
3. script.js imports all modules:
   - { initTabs } from './modules/tabs.js'
   - { initClock } from './modules/clock.js'
   - { initWeather } from './modules/weather.js'
   - { initTodo } from './modules/todo.js'
4. On DOMContentLoaded event, all init functions are called
5. Each module queries its own DOM elements and sets up listeners
```

## Running the Project

### Option 1: Local HTTP Server (Recommended)
Since the project uses ES modules, you need a local server to avoid CORS issues:

```bash
# Using Python 3
python -m http.server 8000
# Open browser: http://localhost:8000/index.html

# Using Node (if serve is installed)
npx serve -l 8000
# Open browser: http://localhost:8000/index.html

# Using Node's built-in (Node 18+)
node --experimental-modules
```

### Option 2: Live Server (VS Code Extension)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

## Configuration

### Weather API Key
The OpenWeather API key is currently hardcoded in `modules/weather.js`:
```javascript
const api = 'eae606ca7963be6ab88a7cffd1f7b097';
```

**⚠️ Security Note**: Never commit API keys to version control. For production:
1. Move key to environment variable or backend proxy
2. Use a `.env` file with a build tool
3. Or fetch the key from a secure backend endpoint

## Development Notes

### Adding a New Feature
1. Create a new module in `modules/new-feature.js`:
   ```javascript
   export function initNewFeature() {
     // Feature initialization code
   }
   ```
2. Import and call in `script.js`:
   ```javascript
   import { initNewFeature } from './modules/new-feature.js';
   // ... in DOMContentLoaded callback
   initNewFeature();
   ```
3. Create a corresponding stylesheet `css/new-feature.css`
4. Import in `style.css`:
   ```css
   @import url("css/new-feature.css");
   ```

### Modular CSS Benefits
- **No naming conflicts**: Each component has its own file
- **Easier maintenance**: CSS changes are isolated to component
- **Better organization**: Media queries centralized in responsive.css
- **Faster load**: Browser can cache individual stylesheets
- **Clear dependencies**: Easy to see which styles apply where

### No Duplicate Code
- All JavaScript logic is in modules (no inline scripts)
- No CSS duplication across files
- Responsive rules consolidated in one file
- Single entry points: `script.js` and `style.css`

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (ES modules supported since Safari 10.1)
- IE 11: Not supported (requires transpilation)

## Performance Tips

1. **Module Loading**: Modules are loaded synchronously on page load
   - For optimization, consider lazy-loading weather module only when tab is opened

2. **CSS**: Import statements are resolved at parse time
   - Consider bundling with tools like Rollup or Webpack for production

3. **LocalStorage**: To-Do data persists in browser storage
   - Safe for this scale; for larger apps, use a backend database

## License

Educational project.

---

**Last Updated**: November 2025
