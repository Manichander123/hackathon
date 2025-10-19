# SmartGoal Backend

Flask-based REST API for SmartGoal financial planning application.

## Features

- 🔐 JWT-based authentication
- 📝 Natural language goal processing
- 💾 MongoDB database integration
- 📊 Goal tracking and analytics
- 🔒 Secure password hashing

## Tech Stack

- **Flask** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Flask-CORS** - Cross-origin resource sharing

## Setup Instructions

### 1. Install Python Dependencies

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
.\venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Install MongoDB

**Option A: Local MongoDB**
- Download and install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service:
  ```bash
  # Windows
  net start MongoDB
  
  # macOS
  brew services start mongodb-community
  
  # Linux
  sudo systemctl start mongod
  ```

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at https://www.mongodb.com/cloud/atlas
- Create a cluster and get your connection string
- Update `MONGO_URI` in `.env` file

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/smartgoal
JWT_SECRET_KEY=your-secret-key-here
```

### 4. Run the Backend Server

```bash
python run.py
```

The server will start on `http://localhost:5000`

### 5. Test the API

Run the test script to verify all endpoints:

```bash
python test_api.py
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user profile (requires auth)

### Goals

- `POST /api/goals` - Create a new goal (requires auth)
- `GET /api/goals` - Get all goals (requires auth)
- `GET /api/goals/<id>` - Get specific goal (requires auth)
- `PUT /api/goals/<id>` - Update goal (requires auth)
- `POST /api/goals/<id>/progress` - Update goal progress (requires auth)
- `DELETE /api/goals/<id>` - Delete goal (requires auth)
- `GET /api/goals/stats` - Get goal statistics (requires auth)

## API Usage Examples

### Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Goal (Natural Language)

```bash
curl -X POST http://localhost:5000/api/goals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "text": "I want to save ₹50,000 in 5 months for a trip to Goa"
  }'
```

### Create Goal (Structured)

```bash
curl -X POST http://localhost:5000/api/goals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "goal_name": "Buy a laptop",
    "amount": 80000,
    "duration_months": 8,
    "category": "electronics"
  }'
```

## Project Structure

```
backend/
├── app/
│   ├── __init__.py          # Flask app factory
│   ├── models/
│   │   ├── user.py          # User model
│   │   └── goal.py          # Goal model
│   ├── routes/
│   │   ├── auth.py          # Authentication routes
│   │   └── goals.py         # Goal management routes
│   ├── services/            # Business logic (future)
│   └── utils/               # Utility functions (future)
├── tests/                   # Unit tests (future)
├── .env                     # Environment variables
├── .env.example             # Environment template
├── requirements.txt         # Python dependencies
├── run.py                   # Application entry point
├── test_api.py              # API test script
└── README.md                # This file
```

## Development

### Running in Development Mode

```bash
export FLASK_ENV=development  # On Windows: set FLASK_ENV=development
python run.py
```

### Running Tests

```bash
pytest tests/
```

## Deployment

### Deploy to Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the following:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python run.py`
4. Add environment variables in Render dashboard

### Deploy to mgx.dev

Follow mgx.dev deployment instructions for Flask applications.

## Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env`
- For Atlas, ensure IP whitelist is configured

### Port Already in Use

```bash
# Find process using port 5000
# Windows
netstat -ano | findstr :5000

# macOS/Linux
lsof -i :5000

# Kill the process or change port in run.py
```

## License

MIT
