from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from bson import ObjectId
from datetime import datetime
import re

from ..models.goal import Goal
from .. import mongo

goals_bp = Blueprint('goals', __name__)

def extract_goal_details(text):
    """Extract goal details from natural language text."""
    # Default values
    amount = None
    duration_months = None
    goal_name = text.strip()
    
    # Extract amount (supports formats like ₹1,00,000, 100000, $1000, etc.)
    amount_match = re.search(r'[₹$]?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)', text)
    if amount_match:
        amount = float(amount_match.group(1).replace(',', ''))
    
    # Extract duration (supports formats like 'in 5 months', 'for 1 year', etc.)
    duration_match = re.search(r'(?:in|for)\s*(\d+)\s*(month|year)', text, re.IGNORECASE)
    if duration_match:
        value = int(duration_match.group(1))
        unit = duration_match.group(2).lower()
        duration_months = value * (12 if unit == 'year' else 1)
    
    # Extract goal name (remove amount and duration from text)
    if amount_match:
        goal_name = goal_name.replace(amount_match.group(0), '').strip()
    if duration_match:
        duration_str = duration_match.group(0)
        goal_name = goal_name.replace(duration_str, '').strip()
    
    # Clean up goal name
    goal_name = re.sub(r'^[^\w]+', '', goal_name)  # Remove leading special chars
    goal_name = re.sub(r'\s+', ' ', goal_name).strip()  # Normalize whitespace
    
    return {
        'goal_name': goal_name or 'New Goal',
        'amount': amount or 0,
        'duration_months': duration_months or 1,
        'monthly_target': (amount / duration_months) if (amount and duration_months) else 0
    }

@goals_bp.route('', methods=['POST'])
@jwt_required()
def create_goal():
    """Create a new goal from natural language or structured data."""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if 'text' in data:
        # Process natural language input
        extracted = extract_goal_details(data['text'])
        goal_data = {
            **extracted,
            'user_id': user_id,
            'progress': 0,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
    else:
        # Process structured input
        required_fields = ['goal_name', 'amount', 'duration_months']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Missing required fields'}), 400
            
        goal_data = {
            'user_id': user_id,
            'goal_name': data['goal_name'],
            'amount': float(data['amount']),
            'duration_months': int(data['duration_months']),
            'monthly_target': float(data['amount']) / max(1, int(data['duration_months'])),
            'progress': float(data.get('progress', 0)),
            'category': data.get('category', 'other'),
            'notes': data.get('notes', ''),
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
    
    # Insert into database
    result = mongo.db.goals.insert_one(goal_data)
    goal_data['_id'] = str(result.inserted_id)
    
    return jsonify(Goal(goal_data).to_dict()), 201

@goals_bp.route('', methods=['GET'])
@jwt_required()
def get_goals():
    """Get all goals for the current user."""
    user_id = get_jwt_identity()
    goals = mongo.db.goals.find({'user_id': user_id}).sort('created_at', -1)
    
    return jsonify([Goal(goal).to_dict() for goal in goals]), 200

@goals_bp.route('/<goal_id>', methods=['GET'])
@jwt_required()
def get_goal(goal_id):
    """Get a specific goal by ID."""
    user_id = get_jwt_identity()
    
    try:
        goal_data = mongo.db.goals.find_one({
            '_id': ObjectId(goal_id),
            'user_id': user_id
        })
        
        if not goal_data:
            return jsonify({'error': 'Goal not found'}), 404
            
        return jsonify(Goal(goal_data).to_dict()), 200
    except:
        return jsonify({'error': 'Invalid goal ID'}), 400

@goals_bp.route('/<goal_id>', methods=['PUT'])
@jwt_required()
def update_goal(goal_id):
    """Update a goal."""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    try:
        # Find the goal
        goal = mongo.db.goals.find_one({
            '_id': ObjectId(goal_id),
            'user_id': user_id
        })
        
        if not goal:
            return jsonify({'error': 'Goal not found'}), 404
        
        # Update fields
        updates = {}
        if 'goal_name' in data:
            updates['goal_name'] = data['goal_name']
        if 'amount' in data:
            updates['amount'] = float(data['amount'])
        if 'duration_months' in data:
            updates['duration_months'] = int(data['duration_months'])
        if 'progress' in data:
            updates['progress'] = float(data['progress'])
        if 'category' in data:
            updates['category'] = data['category']
        if 'notes' in data:
            updates['notes'] = data['notes']
        
        # Recalculate monthly target if amount or duration changed
        if 'amount' in updates or 'duration_months' in updates:
            amount = updates.get('amount', goal['amount'])
            duration = updates.get('duration_months', goal['duration_months'])
            updates['monthly_target'] = amount / max(1, duration)
        
        updates['updated_at'] = datetime.utcnow()
        
        # Update in database
        result = mongo.db.goals.update_one(
            {'_id': ObjectId(goal_id)},
            {'$set': updates}
        )
        
        if result.modified_count == 0:
            return jsonify({'error': 'No changes made'}), 400
        
        # Return updated goal
        updated_goal = mongo.db.goals.find_one({'_id': ObjectId(goal_id)})
        return jsonify(Goal(updated_goal).to_dict()), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@goals_bp.route('/<goal_id>/progress', methods=['POST'])
@jwt_required()
def update_progress(goal_id):
    """Update progress towards a goal."""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if 'amount' not in data:
        return jsonify({'error': 'Amount is required'}), 400
    
    try:
        amount = float(data['amount'])
        
        # Find and update the goal
        result = mongo.db.goals.find_one_and_update(
            {
                '_id': ObjectId(goal_id),
                'user_id': user_id
            },
            {
                '$inc': {'progress': amount},
                '$set': {'updated_at': datetime.utcnow()}
            },
            return_document=True
        )
        
        if not result:
            return jsonify({'error': 'Goal not found'}), 404
        
        # Check if goal is completed
        is_completed = result['progress'] >= result['amount']
        
        return jsonify({
            'goal_id': str(result['_id']),
            'progress': result['progress'],
            'is_completed': is_completed
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@goals_bp.route('/<goal_id>', methods=['DELETE'])
@jwt_required()
def delete_goal(goal_id):
    """Delete a goal."""
    user_id = get_jwt_identity()
    
    try:
        result = mongo.db.goals.delete_one({
            '_id': ObjectId(goal_id),
            'user_id': user_id
        })
        
        if result.deleted_count == 0:
            return jsonify({'error': 'Goal not found'}), 404
            
        return jsonify({'message': 'Goal deleted successfully'}), 200
        
    except:
        return jsonify({'error': 'Invalid goal ID'}), 400

@goals_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    """Get statistics for all goals."""
    user_id = get_jwt_identity()
    
    # Get all goals for the user
    goals = list(mongo.db.goals.find({'user_id': user_id}))
    
    if not goals:
        return jsonify({
            'total_goals': 0,
            'total_amount': 0,
            'total_progress': 0,
            'completed_goals': 0,
            'in_progress_goals': 0,
            'categories': {}
        })
    
    # Calculate statistics
    total_goals = len(goals)
    total_amount = sum(goal['amount'] for goal in goals)
    total_progress = sum(goal['progress'] for goal in goals)
    completed_goals = sum(1 for goal in goals if goal['progress'] >= goal['amount'])
    
    # Group by category
    categories = {}
    for goal in goals:
        category = goal.get('category', 'uncategorized')
        if category not in categories:
            categories[category] = {
                'count': 0,
                'total_amount': 0,
                'total_progress': 0
            }
        categories[category]['count'] += 1
        categories[category]['total_amount'] += goal['amount']
        categories[category]['total_progress'] += goal['progress']
    
    return jsonify({
        'total_goals': total_goals,
        'total_amount': total_amount,
        'total_progress': total_progress,
        'completion_percentage': (total_progress / total_amount * 100) if total_amount > 0 else 0,
        'completed_goals': completed_goals,
        'in_progress_goals': total_goals - completed_goals,
        'categories': categories
    }), 200
