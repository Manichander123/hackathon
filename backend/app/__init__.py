from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_pymongo import PyMongo
from datetime import timedelta
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Initialize extensions
mongo = PyMongo()
jwt = JWTManager()

def create_app():
    """Create and configure the Flask application."""
    app = Flask(__name__)
    
    # Configure app
    app.config['MONGO_URI'] = os.getenv('MONGO_URI', 'mongodb://localhost:27017/smartgoal')
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'your-secret-key')
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=1)
    
    # Initialize CORS with permissive settings for development
    # Note: Cannot use origins="*" with credentials=True, must specify exact origins
    CORS(app, 
         resources={r"/api/*": {
             "origins": ["http://localhost:8080", "http://127.0.0.1:8080"],
             "allow_headers": ["Content-Type", "Authorization"],
             "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
             "supports_credentials": True,
             "expose_headers": ["Content-Type", "Authorization"]
         }}
    )
    
    # Initialize MongoDB
    mongo.init_app(app)
    
    # Test connection and verify mongo.db is accessible
    try:
        with app.app_context():
            # Test the connection
            mongo.cx.admin.command('ping')
            # Verify db is accessible
            db_name = mongo.db.name
            print(f"[OK] MongoDB connected successfully!")
            print(f"[OK] Database: {db_name}")
    except Exception as e:
        print(f"[ERROR] MongoDB connection failed: {e}")
        print(f"[DEBUG] mongo.cx: {mongo.cx}")
        print(f"[DEBUG] mongo.db: {mongo.db}")
        print("[ERROR] Please check your MONGO_URI in .env file.")
    
    jwt.init_app(app)
    
    # Add after_request handler to ensure CORS headers are always present
    @app.after_request
    def after_request(response):
        origin = os.getenv('FRONTEND_URL', 'http://localhost:8080')
        response.headers['Access-Control-Allow-Origin'] = origin
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
        response.headers['Access-Control-Max-Age'] = '0'  # Disable preflight caching during development
        return response
    
    # Add error handler to ensure CORS headers are sent even on errors
    @app.errorhandler(Exception)
    def handle_error(error):
        response = jsonify({
            'error': str(error),
            'message': 'An internal error occurred'
        })
        response.status_code = 500
        
        # Ensure CORS headers are present
        origin = os.getenv('FRONTEND_URL', 'http://localhost:8080')
        response.headers['Access-Control-Allow-Origin'] = origin
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        
        return response
    
    # Health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health_check():
        try:
            # Try to ping MongoDB
            mongo.db.command('ping')
            db_status = 'connected'
        except:
            db_status = 'disconnected'
        
        return jsonify({
            'status': 'running',
            'database': db_status,
            'message': 'SmartGoal Backend API'
        })
    
    # Register blueprints
    from .routes.auth import auth_bp
    from .routes.goals import goals_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(goals_bp, url_prefix='/api/goals')
    
    return app
