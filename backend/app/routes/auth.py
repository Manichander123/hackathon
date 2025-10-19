from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from bson import ObjectId
from datetime import datetime
from urllib.parse import urlparse

from ..models.user import User
from .. import mongo

auth_bp = Blueprint('auth', __name__)

def get_db():
    """Get database reference from MongoDB connection."""
    # Parse the MONGO_URI to extract database name
    mongo_uri = current_app.config['MONGO_URI']
    # For mongodb+srv://user:pass@host/dbname?params format
    if '//' in mongo_uri:
        path_part = mongo_uri.split('//')[-1]  # Remove protocol
        if '/' in path_part:
            db_part = path_part.split('/', 1)[-1]  # Get part after host
            db_name = db_part.split('?')[0]  # Remove query params
            if db_name:
                return mongo.cx[db_name]
    return mongo.cx['smartgoal']  # Fallback to default

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user."""
    try:
        data = request.get_json()
        
        # Validate input
        if not all(k in data for k in ['name', 'email', 'password']):
            return jsonify({'error': 'Missing required fields'}), 400
        
        # Get database reference
        db = get_db()
        
        # Check if user already exists
        if db.users.find_one({'email': data['email']}):
            return jsonify({'error': 'Email already registered'}), 400
    except Exception as e:
        current_app.logger.error(f"Registration error: {e}")
        return jsonify({'error': str(e)}), 500
    
    # Create new user
    user_data = {
        'name': data['name'],
        'email': data['email'],
        'password_hash': generate_password_hash(data['password']),
        'created_at': datetime.utcnow(),
        'updated_at': datetime.utcnow()
    }
    
    # Insert user into database
    result = db.users.insert_one(user_data)
    user_data['_id'] = str(result.inserted_id)
    
    # Generate JWT token
    access_token = create_access_token(identity=str(result.inserted_id))
    
    return jsonify({
        'message': 'User registered successfully',
        'access_token': access_token,
        'user': {
            'id': str(result.inserted_id),
            'name': user_data['name'],
            'email': user_data['email']
        }
    }), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    """User login and return JWT token."""
    data = request.get_json()
    
    if not all(k in data for k in ['email', 'password']):
        return jsonify({'error': 'Missing email or password'}), 400
    
    # Get database reference
    db = get_db()
    user_data = db.users.find_one({'email': data['email']})
    
    if not user_data or not check_password_hash(user_data['password_hash'], data['password']):
        return jsonify({'error': 'Invalid email or password'}), 401
    
    # Generate JWT token
    access_token = create_access_token(identity=str(user_data['_id']))
    
    return jsonify({
        'access_token': access_token,
        'user': {
            'id': str(user_data['_id']),
            'name': user_data['name'],
            'email': user_data['email']
        }
    }), 200

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    """Get current user's profile."""
    current_user_id = get_jwt_identity()
    
    # Get database reference
    db = get_db()
    user_data = db.users.find_one({'_id': ObjectId(current_user_id)})
    
    if not user_data:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({
        'id': str(user_data['_id']),
        'name': user_data['name'],
        'email': user_data['email'],
        'created_at': user_data['created_at'].isoformat(),
        'updated_at': user_data['updated_at'].isoformat()
    }), 200
