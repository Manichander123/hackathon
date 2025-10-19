# SmartGoal - Quick Reference Guide

## Project Overview

**SmartGoal** is a full-stack financial goal planning application with:
- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Flask + Python + MongoDB
- **Features**: Natural language goal input, progress tracking, analytics

## Quick Start Commands

### First Time Setup

```bash
# Backend Setup
cd backend
python -m venv venv
.\venv\Scripts\activate          # Windows
source venv/bin/activate         # macOS/Linux
pip install -r requirements.txt
# Edit .env file with MongoDB URI and JWT secret
python run.py

# Frontend Setup (in new terminal)
cd frontend
npm install
npm run dev
```

### Daily Development

```bash
# Start Backend
cd backend
.\venv\Scripts\activate          # Windows
source venv/bin/activate         # macOS/Linux
python run.py

# Start Frontend (in new terminal)
cd frontend
npm run dev
```

## Directory Structure

```
smartgoal-plan-main/
├── frontend/        # React application
├── backend/         # Flask API
└── *.md            # Documentation
```

## Key Files

### Frontend
- `frontend/src/App.tsx` - Main app with routing
- `frontend/src/pages/Dashboard.tsx` - Main dashboard
- `frontend/src/services/api.ts` - API calls
- `frontend/.env` - API URL configuration

### Backend
- `backend/run.py` - Start server
- `backend/app/__init__.py` - App factory & CORS
- `backend/app/routes/auth.py` - Auth endpoints
- `backend/app/routes/goals.py` - Goal endpoints
- `backend/.env` - MongoDB & JWT configuration

## Common Commands

### Frontend

```bash
cd frontend

# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run linter

# Add UI component
npx shadcn-ui@latest add [component-name]
```

### Backend

```bash
cd backend

# Development
python run.py            # Start server
python test_api.py       # Test API endpoints

# Dependencies
pip install [package]    # Install package
pip freeze > requirements.txt  # Update requirements
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Goals
- `POST /api/goals` - Create goal
- `GET /api/goals` - Get all goals
- `GET /api/goals/<id>` - Get specific goal
- `PUT /api/goals/<id>` - Update goal
- `DELETE /api/goals/<id>` - Delete goal
- `POST /api/goals/<id>/progress` - Update progress
- `GET /api/goals/stats` - Get statistics

### Health
- `GET /api/health` - Check server status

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

## Default Ports

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:5173 (or 8081 if 5173 is busy)

## Troubleshooting

### Backend won't start
```bash
cd backend
.\venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

### Frontend won't start
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### CORS errors
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `frontend/.env`
- Restart both servers

### MongoDB connection failed
- Check MongoDB is running (local)
- Verify `MONGO_URI` in `backend/.env`
- For Atlas: Check connection string and IP whitelist

## File Locations

### Add new React component
`frontend/src/components/YourComponent.tsx`

### Add new page
`frontend/src/pages/YourPage.tsx`

### Add new API endpoint
`backend/app/routes/your_route.py`

### Add new data model
`backend/app/models/your_model.py`

## Testing

### Test Backend
```bash
cd backend
python test_api.py
```

### Test Frontend
1. Start both servers
2. Open http://localhost:5173
3. Test features manually

## Build for Production

### Frontend
```bash
cd frontend
npm run build
# Output: frontend/dist/
```

### Backend
No build needed - deploy Python files directly

## Deployment

### Frontend (Vercel/Netlify)
- Build command: `npm run build`
- Publish directory: `dist`
- Root directory: `frontend`
- Environment variable: `VITE_API_URL=https://your-backend.com/api`

### Backend (Render/Railway)
- Root directory: `backend`
- Start command: `python run.py`
- Environment variables: `MONGO_URI`, `JWT_SECRET_KEY`, `PORT`

## Documentation Files

- `README.md` - Main project documentation
- `SETUP.md` - Complete setup guide
- `PROJECT_STRUCTURE.md` - Detailed structure
- `REORGANIZATION_SUMMARY.md` - What changed
- `QUICK_REFERENCE.md` - This file
- `frontend/README.md` - Frontend docs
- `backend/README.md` - Backend docs

## Tech Stack Summary

### Frontend
- React 18, TypeScript, Vite
- Tailwind CSS, shadcn/ui
- React Router, React Query
- Recharts, Lucide Icons

### Backend
- Flask, Python 3.8+
- MongoDB, PyMongo
- JWT Authentication
- Flask-CORS

## Natural Language Examples

Try these in the goal input:
- "Save ₹50,000 in 5 months for vacation"
- "I want to buy a laptop for ₹80,000 in 8 months"
- "Need ₹100,000 in 10 months for bike"

## Support

- Check documentation in root directory
- Review code comments
- Test API with `test_api.py`

## License

MIT License

---

**Quick Tip**: Bookmark this file for easy reference during development!
