# SmartGoal - Complete Project Structure

This document provides a detailed overview of the entire project structure after reorganization.

## Root Directory

```
smartgoal-plan-main/
├── frontend/              # React + TypeScript frontend application
├── backend/               # Flask + Python backend application
├── .gitignore            # Git ignore rules for both frontend and backend
├── README.md             # Main project documentation
├── SETUP.md              # Complete setup guide
└── PROJECT_STRUCTURE.md  # This file
```

## Frontend Directory (`frontend/`)

### Overview
The frontend is a modern React application built with TypeScript, Vite, and Tailwind CSS.

### Structure

```
frontend/
├── src/                          # Source code
│   ├── components/              # React components
│   │   ├── ui/                 # shadcn/ui components (49 files)
│   │   │   ├── accordion.tsx
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── alert.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── calendar.tsx
│   │   │   ├── card.tsx
│   │   │   ├── carousel.tsx
│   │   │   ├── chart.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── command.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── select.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── slider.tsx
│   │   │   ├── switch.tsx
│   │   │   ├── table.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   ├── tooltip.tsx
│   │   │   └── ... (and more)
│   │   ├── GoalCard.tsx        # Goal display card component
│   │   ├── GoalCharts.tsx      # Data visualization with Recharts
│   │   ├── GoalInput.tsx       # Goal creation form with NLP
│   │   └── Navbar.tsx          # Navigation bar
│   │
│   ├── contexts/               # React Context providers
│   │   └── AuthContext.tsx    # Authentication state management
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── use-mobile.tsx     # Mobile detection hook
│   │   └── use-toast.ts       # Toast notification hook
│   │
│   ├── pages/                  # Page components (routes)
│   │   ├── Auth.tsx           # Login/Register page
│   │   ├── Dashboard.tsx      # Main dashboard with goals
│   │   ├── Index.tsx          # Landing page
│   │   ├── NotFound.tsx       # 404 error page
│   │   └── Profile.tsx        # User profile page
│   │
│   ├── services/              # API integration
│   │   └── api.ts            # API client and methods
│   │
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts          # Goal, User, and other types
│   │
│   ├── lib/                   # Utility functions
│   │   └── utils.ts          # Helper functions (cn, etc.)
│   │
│   ├── App.css               # Application styles
│   ├── App.tsx               # Main App component with routing
│   ├── index.css             # Global styles and Tailwind imports
│   ├── main.tsx              # Application entry point
│   └── vite-env.d.ts         # Vite type declarations
│
├── public/                    # Static assets
│   ├── vite.svg              # Vite logo
│   └── ... (other static files)
│
├── node_modules/             # Node.js dependencies (gitignored)
│
├── .env                      # Environment variables
├── bun.lockb                 # Bun lock file
├── components.json           # shadcn/ui configuration
├── eslint.config.js          # ESLint configuration
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── package-lock.json         # npm lock file
├── postcss.config.js         # PostCSS configuration
├── README.md                 # Frontend documentation
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.app.json         # TypeScript app configuration
├── tsconfig.json             # TypeScript base configuration
├── tsconfig.node.json        # TypeScript Node configuration
└── vite.config.ts            # Vite build configuration
```

### Key Frontend Files

#### Configuration Files
- **package.json** - Dependencies, scripts, and project metadata
- **vite.config.ts** - Vite bundler configuration with path aliases
- **tailwind.config.ts** - Tailwind CSS theme and plugin configuration
- **tsconfig.json** - TypeScript compiler options
- **eslint.config.js** - Code linting rules
- **components.json** - shadcn/ui component configuration

#### Core Application Files
- **main.tsx** - Application entry point, renders App component
- **App.tsx** - Main component with React Router setup
- **index.css** - Global styles and Tailwind directives

#### API Integration
- **services/api.ts** - All API calls to backend (login, register, goals, etc.)

#### Type Definitions
- **types/index.ts** - TypeScript interfaces for Goal, User, etc.

## Backend Directory (`backend/`)

### Overview
The backend is a Flask REST API with MongoDB database integration.

### Structure

```
backend/
├── app/                      # Application package
│   ├── models/              # Data models
│   │   ├── __init__.py
│   │   ├── goal.py         # Goal model class
│   │   └── user.py         # User model class
│   │
│   ├── routes/              # API route handlers
│   │   ├── __init__.py
│   │   ├── auth.py         # Authentication routes (/api/auth/*)
│   │   └── goals.py        # Goal management routes (/api/goals/*)
│   │
│   ├── services/            # Business logic (currently empty)
│   │
│   ├── utils/               # Utility functions (currently empty)
│   │
│   ├── __init__.py          # App factory and CORS configuration
│   └── __pycache__/         # Python cache (gitignored)
│
├── tests/                   # Test files (currently empty)
│
├── venv/                    # Python virtual environment (gitignored)
│   ├── Scripts/            # Windows executables
│   ├── Lib/                # Python libraries
│   └── ... (virtual environment files)
│
├── .env                     # Environment variables (gitignored)
├── .env.example             # Example environment variables
├── README.md                # Backend documentation
├── requirements.txt         # Python dependencies
├── run.py                   # Application entry point
├── SETUP_MONGODB.md         # MongoDB setup guide
└── test_api.py              # API testing script
```

### Key Backend Files

#### Application Entry Point
- **run.py** - Starts the Flask development server

#### App Factory
- **app/__init__.py** - Creates and configures Flask app, sets up CORS, registers blueprints

#### Models
- **app/models/user.py** - User data model (name, email, password_hash)
- **app/models/goal.py** - Goal data model (title, amount, deadline, etc.)

#### Routes (API Endpoints)
- **app/routes/auth.py** - Authentication endpoints:
  - POST /api/auth/register - User registration
  - POST /api/auth/login - User login
  - GET /api/auth/me - Get current user

- **app/routes/goals.py** - Goal management endpoints:
  - POST /api/goals - Create goal
  - GET /api/goals - Get all user goals
  - GET /api/goals/<id> - Get specific goal
  - PUT /api/goals/<id> - Update goal
  - DELETE /api/goals/<id> - Delete goal
  - POST /api/goals/<id>/progress - Update progress
  - GET /api/goals/stats - Get statistics

#### Configuration
- **requirements.txt** - Python package dependencies
- **.env** - Environment variables (MONGO_URI, JWT_SECRET_KEY)
- **.env.example** - Template for environment variables

#### Testing
- **test_api.py** - Comprehensive API testing script

## Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/smartgoal
JWT_SECRET_KEY=your-secret-key-here
FLASK_ENV=development
PORT=5000
```

## Dependencies

### Frontend Dependencies (package.json)

**Core:**
- react, react-dom - UI library
- react-router-dom - Routing
- typescript - Type safety

**Build Tools:**
- vite - Build tool and dev server
- @vitejs/plugin-react-swc - React plugin for Vite

**Styling:**
- tailwindcss - Utility CSS framework
- @tailwindcss/typography - Typography plugin
- tailwindcss-animate - Animation utilities
- tailwind-merge, clsx - Class name utilities

**UI Components:**
- @radix-ui/* - Headless UI components
- lucide-react - Icons
- recharts - Charts and graphs
- cmdk - Command menu
- sonner - Toast notifications
- next-themes - Theme management

**Forms & Validation:**
- react-hook-form - Form management
- zod - Schema validation
- @hookform/resolvers - Form validation integration

**Data Fetching:**
- @tanstack/react-query - Data fetching and caching

### Backend Dependencies (requirements.txt)

**Core:**
- Flask==2.3.3 - Web framework
- Werkzeug - WSGI utilities

**Database:**
- Flask-PyMongo==2.3.0 - MongoDB integration
- pymongo==4.5.0 - MongoDB driver

**Authentication:**
- Flask-JWT-Extended==4.5.2 - JWT authentication
- PyJWT==2.8.0 - JWT library
- bcrypt==4.0.1 - Password hashing

**CORS:**
- Flask-Cors==4.0.0 - Cross-origin requests

**Utilities:**
- python-dotenv==1.0.0 - Environment variables
- python-dateutil==2.8.2 - Date utilities
- requests==2.31.0 - HTTP library

**Testing:**
- pytest==7.4.0 - Testing framework
- pytest-cov==4.1.0 - Code coverage

## File Count Summary

- **Frontend**: ~85 files (excluding node_modules)
  - React components: ~60 files
  - Configuration files: ~10 files
  - Pages: 5 files
  - Other: ~10 files

- **Backend**: ~15 files (excluding venv)
  - Python files: ~8 files
  - Configuration files: ~5 files
  - Documentation: ~2 files

## Removed Files

The following unnecessary files were removed during reorganization:

- `supabase/` - Supabase integration (not used, using MongoDB)
- `frontend/src/integrations/` - Supabase client files
- `CHECKLIST.md` - Development checklist
- `CORS_FIX.md` - CORS fix documentation
- `FINAL_UPDATE.md` - Update notes
- `PROJECT_SUMMARY.md` - Old project summary
- `QUICKSTART.md` - Quick start guide (replaced by SETUP.md)
- `SETUP_COMPLETE.md` - Setup completion notes

## Important Notes

1. **Virtual Environment**: The `backend/venv/` folder contains the Python virtual environment and should not be committed to git.

2. **Node Modules**: The `frontend/node_modules/` folder contains npm packages and should not be committed to git.

3. **Environment Files**: `.env` files contain sensitive information and are gitignored. Use `.env.example` as a template.

4. **Build Output**: 
   - Frontend: `frontend/dist/` (created by `npm run build`)
   - Backend: `backend/__pycache__/` (Python cache)

5. **Lock Files**: 
   - `package-lock.json` and `bun.lockb` ensure consistent dependency versions
   - Should be committed to git

## Development Workflow

1. **Frontend Development**: Edit files in `frontend/src/`, Vite hot-reloads automatically
2. **Backend Development**: Edit files in `backend/app/`, restart Flask server
3. **Adding Components**: Use `npx shadcn-ui@latest add [component]`
4. **API Changes**: Update `frontend/src/services/api.ts` and `backend/app/routes/`

## Build Process

### Frontend Build
```bash
cd frontend
npm run build
# Output: frontend/dist/
```

### Backend Deployment
```bash
cd backend
# No build step needed, deploy Python files directly
```

## Total Lines of Code (Approximate)

- **Frontend**: ~15,000 lines (including UI components)
- **Backend**: ~1,500 lines
- **Total**: ~16,500 lines

This is a clean, production-ready codebase with no unnecessary files.
