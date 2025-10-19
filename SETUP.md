# SmartGoal - Complete Setup Guide

This guide will help you set up the SmartGoal application from scratch.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download](https://www.python.org/)
- **MongoDB** - Choose one:
  - Local installation - [Download](https://www.mongodb.com/try/download/community)
  - MongoDB Atlas (Cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)

## Step-by-Step Setup

### Step 1: Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd smartgoal-plan-main

# Or download and extract the ZIP file
```

### Step 2: Backend Setup

#### 2.1 Navigate to Backend Directory

```bash
cd backend
```

#### 2.2 Create Python Virtual Environment

**Windows:**
```bash
python -m venv venv
.\venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt.

#### 2.3 Install Python Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- Flask (web framework)
- Flask-CORS (cross-origin requests)
- Flask-JWT-Extended (authentication)
- Flask-PyMongo (MongoDB integration)
- bcrypt (password hashing)
- python-dotenv (environment variables)
- And other dependencies

#### 2.4 Set Up MongoDB

**Option A: MongoDB Atlas (Recommended for beginners)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier M0)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
7. Replace `<password>` with your database password
8. Add database name at the end: `mongodb+srv://username:password@cluster.mongodb.net/smartgoal`

**Option B: Local MongoDB**

1. Install MongoDB Community Edition
2. Start MongoDB service:
   - Windows: MongoDB should start automatically
   - macOS: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
3. Use connection string: `mongodb://localhost:27017/smartgoal`

For detailed MongoDB setup, see `backend/SETUP_MONGODB.md`

#### 2.5 Configure Environment Variables

Edit the `.env` file in the `backend` directory:

```env
# MongoDB connection string
MONGO_URI=mongodb://localhost:27017/smartgoal
# OR for Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/smartgoal

# Secret key for JWT tokens (change this to a random string)
JWT_SECRET_KEY=your-super-secret-key-change-this

# Flask environment
FLASK_ENV=development

# Port (optional, defaults to 5000)
PORT=5000
```

**Important:** Change `JWT_SECRET_KEY` to a random, secure string!

#### 2.6 Test Backend

```bash
python run.py
```

You should see:
```
[OK] MongoDB connected successfully!
 * Running on http://0.0.0.0:5000
```

Or if MongoDB is not connected:
```
[WARNING] MongoDB connection warning: ...
 * Running on http://0.0.0.0:5000
```

Test the health endpoint:
```bash
# In a new terminal
curl http://localhost:5000/api/health
```

Keep the backend running for now.

### Step 3: Frontend Setup

#### 3.1 Navigate to Frontend Directory

Open a **new terminal** and navigate to the frontend directory:

```bash
cd frontend
```

#### 3.2 Install Node Dependencies

```bash
npm install
```

This will install all React, TypeScript, Vite, and UI dependencies.

#### 3.3 Configure Environment Variables

The `.env` file in the `frontend` directory should already be configured:

```env
VITE_API_URL=http://localhost:5000/api
```

If deploying to production, update this to your backend URL.

#### 3.4 Start Frontend Development Server

```bash
npm run dev
```

You should see:
```
VITE v5.4.19  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: http://192.168.x.x:5173/
```

If port 5173 is in use, Vite will automatically use 8081 or another available port.

### Step 4: Access the Application

1. Open your browser
2. Go to `http://localhost:5173` (or the port shown in your terminal)
3. You should see the SmartGoal landing page

### Step 5: Test the Application

#### 5.1 Register a New User

1. Click "Get Started" or "Sign Up"
2. Fill in:
   - Name: Your name
   - Email: your@email.com
   - Password: Choose a secure password
3. Click "Register"
4. You should be redirected to the dashboard

#### 5.2 Create Your First Goal

1. In the dashboard, find the goal input section
2. Try natural language:
   - "Save ₹50,000 in 5 months for vacation"
   - "I want to buy a laptop for ₹80,000 in 8 months"
3. Or use the structured form
4. Click "Create Goal"

#### 5.3 Track Progress

1. Click on a goal card
2. Click "Update Progress"
3. Enter the amount you've saved
4. View updated progress bar and charts

## Running the Application (After Initial Setup)

### Start Backend

```bash
cd backend

# Activate virtual environment
.\venv\Scripts\activate  # Windows
source venv/bin/activate # macOS/Linux

# Run server
python run.py
```

### Start Frontend

```bash
cd frontend
npm run dev
```

## Common Issues and Solutions

### Issue: "ModuleNotFoundError" in Backend

**Solution:** Activate virtual environment and reinstall dependencies
```bash
cd backend
.\venv\Scripts\activate
pip install -r requirements.txt
```

### Issue: CORS Errors in Browser Console

**Solution:** 
1. Ensure backend is running on port 5000
2. Check `VITE_API_URL` in `frontend/.env`
3. Restart both servers

### Issue: MongoDB Connection Failed

**Solution:**
1. For local MongoDB: Ensure MongoDB service is running
2. For Atlas: Check connection string, password, and IP whitelist
3. Verify `MONGO_URI` in `backend/.env`

### Issue: Port Already in Use

**Backend:**
```bash
# Change PORT in backend/.env
PORT=5001
```

**Frontend:**
Vite will automatically try the next available port.

### Issue: "npm: command not found"

**Solution:** Install Node.js from https://nodejs.org/

### Issue: "python: command not found"

**Solution:** 
- Windows: Install Python from https://www.python.org/
- macOS: Use `python3` instead of `python`
- Linux: `sudo apt install python3 python3-pip`

## Development Workflow

### Making Changes to Frontend

1. Edit files in `frontend/src/`
2. Vite will automatically reload the browser
3. Check browser console for errors

### Making Changes to Backend

1. Edit files in `backend/app/`
2. Restart the Flask server (Ctrl+C, then `python run.py`)
3. Check terminal for errors

### Adding New Dependencies

**Frontend:**
```bash
cd frontend
npm install package-name
```

**Backend:**
```bash
cd backend
.\venv\Scripts\activate
pip install package-name
pip freeze > requirements.txt
```

## Testing

### Test Backend API

```bash
cd backend
python test_api.py
```

This will test:
- User registration
- User login
- Goal creation
- Goal retrieval
- Progress updates
- Statistics

### Test Frontend

1. Start both servers
2. Open browser to `http://localhost:5173`
3. Test all features manually

## Building for Production

### Build Frontend

```bash
cd frontend
npm run build
```

This creates a `dist` folder with optimized production files.

### Preview Production Build

```bash
npm run preview
```

## Next Steps

1. **Customize the Application**
   - Update branding and colors in `frontend/tailwind.config.ts`
   - Modify goal categories in backend
   - Add new features

2. **Deploy to Production**
   - See deployment section in main README.md
   - Use environment variables for production URLs
   - Set up proper MongoDB Atlas cluster

3. **Secure Your Application**
   - Change `JWT_SECRET_KEY` to a strong random string
   - Use HTTPS in production
   - Set up proper CORS origins in production

## Getting Help

- Check the main [README.md](./README.md)
- Review [Backend Documentation](./backend/README.md)
- Review [Frontend Documentation](./frontend/README.md)
- Check [MongoDB Setup Guide](./backend/SETUP_MONGODB.md)

## Project Structure Reference

```
smartgoal-plan-main/
├── frontend/           # React application
│   ├── src/           # Source code
│   ├── public/        # Static assets
│   └── package.json   # Dependencies
├── backend/           # Flask application
│   ├── app/          # Application code
│   ├── venv/         # Virtual environment
│   └── run.py        # Entry point
├── README.md         # Main documentation
└── SETUP.md          # This file
```

## Congratulations!

You've successfully set up SmartGoal! Start creating and tracking your financial goals.
