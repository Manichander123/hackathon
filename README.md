# SmartGoal - Financial Goal Planning Application

Transform your financial dreams into actionable savings plans with AI-powered natural language processing.

## Overview

SmartGoal is a full-stack web application that helps users set and track financial goals. Simply describe your goal in plain language (e.g., "I want to save ₹50,000 in 5 months for a trip to Goa"), and SmartGoal will automatically extract the details and create a structured savings plan.

## Features

- **Natural Language Processing**: Describe goals in plain English
- **User Authentication**: Secure JWT-based authentication
- **Goal Management**: Create, update, track, and delete financial goals
- **Visual Analytics**: Charts and graphs to visualize progress
- **Progress Tracking**: Monitor savings progress towards each goal
- **Category Organization**: Organize goals by categories
- **Responsive Design**: Beautiful UI that works on all devices

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Recharts** for data visualization
- **React Router** for navigation
- **React Query** for data fetching

### Backend
- **Flask** (Python) REST API
- **MongoDB** for database
- **JWT** for authentication
- **bcrypt** for password hashing
- **Flask-CORS** for cross-origin requests
- **Regex-based NLP** for goal extraction

## Project Structure

```
smartgoal-plan-main/
├── frontend/                    # React frontend application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── ui/            # shadcn/ui components
│   │   │   ├── GoalCard.tsx   # Goal display component
│   │   │   ├── GoalCharts.tsx # Data visualization
│   │   │   ├── GoalInput.tsx  # Goal creation form
│   │   │   └── Navbar.tsx     # Navigation bar
│   │   ├── contexts/          # React contexts
│   │   │   └── AuthContext.tsx # Authentication state
│   │   ├── hooks/             # Custom React hooks
│   │   ├── pages/             # Page components
│   │   │   ├── Auth.tsx       # Login/Register page
│   │   │   ├── Dashboard.tsx  # Main dashboard
│   │   │   ├── Index.tsx      # Landing page
│   │   │   ├── Profile.tsx    # User profile
│   │   │   └── NotFound.tsx   # 404 page
│   │   ├── services/          # API service layer
│   │   │   └── api.ts         # API client
│   │   ├── types/             # TypeScript types
│   │   │   └── index.ts       # Type definitions
│   │   ├── lib/               # Utility functions
│   │   ├── App.tsx            # Main app component
│   │   └── main.tsx           # Entry point
│   ├── public/                # Static assets
│   ├── index.html             # HTML template
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.ts         # Vite configuration
│   ├── tailwind.config.ts     # Tailwind configuration
│   ├── tsconfig.json          # TypeScript configuration
│   └── .env                   # Frontend environment variables
│
└── backend/                    # Flask backend application
    ├── app/
    │   ├── models/            # Data models
    │   │   ├── goal.py        # Goal model
    │   │   └── user.py        # User model
    │   ├── routes/            # API routes
    │   │   ├── auth.py        # Authentication routes
    │   │   └── goals.py       # Goal management routes
    │   ├── services/          # Business logic (future)
    │   └── __init__.py        # App factory & CORS config
    ├── tests/                 # Backend tests
    ├── venv/                  # Python virtual environment
    ├── requirements.txt       # Python dependencies
    ├── run.py                 # Application entry point
    ├── .env                   # Backend environment variables
    └── README.md              # Backend documentation
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **MongoDB** (local or Atlas)

### Quick Start

#### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Edit backend/.env file:
MONGO_URI=mongodb://localhost:27017/smartgoal
JWT_SECRET_KEY=your-secret-key-here

# Run the backend
python run.py
```

Backend will run on `http://localhost:5000`

#### 2. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# The .env file is already configured with:
# VITE_API_URL=http://localhost:5000/api

# Run the frontend
npm run dev
```

Frontend will run on `http://localhost:5173` or `http://localhost:8081`

### MongoDB Setup

**Option A: Local MongoDB**
- Install MongoDB Community Edition
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/smartgoal`

**Option B: MongoDB Atlas (Recommended)**
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in `backend/.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/smartgoal
   ```

For detailed MongoDB setup instructions, see `backend/SETUP_MONGODB.md`

## Usage

1. **Register/Login**: Create an account or sign in
2. **Create a Goal**: 
   - Type your goal in natural language: "Save ₹100,000 in 10 months for a bike"
   - Or use the structured form
3. **View Dashboard**: See all your goals with progress tracking
4. **Update Progress**: Mark savings progress on each goal
5. **Analyze**: View charts showing your financial progress

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Goals
- `POST /api/goals` - Create new goal (requires auth)
- `GET /api/goals` - Get all user goals (requires auth)
- `GET /api/goals/<id>` - Get specific goal (requires auth)
- `PUT /api/goals/<id>` - Update goal (requires auth)
- `POST /api/goals/<id>/progress` - Update progress (requires auth)
- `DELETE /api/goals/<id>` - Delete goal (requires auth)
- `GET /api/goals/stats` - Get statistics (requires auth)

### Health Check
- `GET /api/health` - Check backend status

## Development

### Frontend Development

```bash
cd frontend

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Backend Development

```bash
cd backend

# Activate virtual environment
.\venv\Scripts\activate  # Windows
source venv/bin/activate # macOS/Linux

# Run development server
python run.py

# Run tests
python test_api.py
```

## Testing

### Test Backend API
```bash
cd backend
python test_api.py
```

This will test all API endpoints including:
- User registration and login
- Goal creation and management
- Progress tracking
- Statistics

### Test Frontend
```bash
cd frontend
npm run dev
# Open http://localhost:5173 in browser
```

## Deployment

### Backend Deployment (Render/Railway/mgx.dev)

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables:
   - `MONGO_URI`
   - `JWT_SECRET_KEY`
   - `PORT` (usually 5000)
4. Deploy from `backend` directory
5. Use `run.py` as entry point

### Frontend Deployment (Vercel/Netlify)

1. Build the project:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy `dist` folder
3. Set environment variable:
   - `VITE_API_URL=https://your-backend-url.com/api`
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Root directory: `frontend`

## Environment Variables

### Frontend (.env in frontend/)
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env in backend/)
```env
MONGO_URI=mongodb://localhost:27017/smartgoal
JWT_SECRET_KEY=your-secret-key-here
FLASK_ENV=development
PORT=5000
```

## Troubleshooting

### CORS Errors
- Ensure backend is running on port 5000
- Check that `VITE_API_URL` in frontend/.env matches backend URL
- CORS is configured in `backend/app/__init__.py`

### MongoDB Connection Issues
- Verify MongoDB is running (local) or connection string is correct (Atlas)
- Check firewall settings
- For Atlas: Ensure IP address is whitelisted

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Vite will automatically try another port (8081, 8082, etc.)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

## Author

Built with love using modern web technologies

## Additional Resources

- [Backend Documentation](./backend/README.md)
- [MongoDB Setup Guide](./backend/SETUP_MONGODB.md)
- [API Testing Guide](./backend/test_api.py)

## Support

For issues and questions, please create an issue in the repository.
