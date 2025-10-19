# MongoDB Setup Guide

You have two options for setting up MongoDB:

## Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start)

1. **Create a free MongoDB Atlas account**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up with your email or Google account

2. **Create a free cluster**
   - Click "Build a Database"
   - Select "M0 FREE" tier
   - Choose a cloud provider and region (closest to you)
   - Click "Create Cluster"

3. **Create a database user**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `smartgoal_user`
   - Password: Generate a secure password (save it!)
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist your IP address**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development only!)
   - Click "Confirm"

5. **Get your connection string**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://smartgoal_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<password>` with your actual password
   - Add database name at the end: `/smartgoal`

6. **Update your .env file**
   ```
   MONGO_URI=mongodb+srv://smartgoal_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/smartgoal?retryWrites=true&w=majority
   ```

## Option 2: Local MongoDB Installation

### Windows

1. **Download MongoDB Community Server**
   - Go to https://www.mongodb.com/try/download/community
   - Select "Windows" and download the MSI installer

2. **Install MongoDB**
   - Run the installer
   - Choose "Complete" installation
   - Install as a Windows Service
   - Install MongoDB Compass (GUI tool)

3. **Verify installation**
   ```powershell
   mongod --version
   ```

4. **Start MongoDB service**
   ```powershell
   net start MongoDB
   ```

5. **Your connection string** (already in .env):
   ```
   MONGO_URI=mongodb://localhost:27017/smartgoal
   ```

### macOS

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify
mongod --version
```

### Linux (Ubuntu/Debian)

```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify
mongod --version
```

## Quick Test

After setting up MongoDB, test the connection:

```python
# test_connection.py
from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

try:
    client = MongoClient(os.getenv('MONGO_URI'))
    db = client.smartgoal
    print("✅ MongoDB connection successful!")
    print(f"Database: {db.name}")
    print(f"Collections: {db.list_collection_names()}")
except Exception as e:
    print(f"❌ MongoDB connection failed: {e}")
```

Run: `python test_connection.py`
