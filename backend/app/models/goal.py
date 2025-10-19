from datetime import datetime
from bson import ObjectId

class Goal:
    def __init__(self, data):
        self.id = str(data.get('_id', ObjectId()))
        self.user_id = data['user_id']
        self.goal_name = data['goal_name']
        self.amount = float(data['amount'])
        self.duration_months = int(data['duration_months'])
        self.monthly_target = float(data.get('monthly_target', self.amount / self.duration_months if self.duration_months > 0 else 0))
        self.progress = float(data.get('progress', 0.0))
        self.category = data.get('category', 'other')
        self.notes = data.get('notes', '')
        self.created_at = data.get('created_at', datetime.utcnow())
        self.updated_at = data.get('updated_at', datetime.utcnow())

    def update_progress(self, amount):
        """Update the progress towards the goal."""
        self.progress = min(self.progress + amount, self.amount)
        self.updated_at = datetime.utcnow()
        return self.progress >= self.amount  # Returns True if goal is completed

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'goal_name': self.goal_name,
            'amount': self.amount,
            'duration_months': self.duration_months,
            'monthly_target': self.monthly_target,
            'progress': self.progress,
            'progress_percentage': (self.progress / self.amount * 100) if self.amount > 0 else 0,
            'category': self.category,
            'notes': self.notes,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
            'is_completed': self.progress >= self.amount
        }

    @classmethod
    def from_dict(cls, data):
        return cls(data)
