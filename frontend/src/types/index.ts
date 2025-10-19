/**
 * TypeScript types for the application
 */

export interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  goal_name: string;
  amount: number;
  duration_months: number;
  monthly_target: number;
  progress: number;
  progress_percentage: number;
  category: string;
  notes: string;
  created_at: string;
  updated_at: string;
  is_completed: boolean;
}

export interface GoalStats {
  total_goals: number;
  total_amount: number;
  total_progress: number;
  completion_percentage: number;
  completed_goals: number;
  in_progress_goals: number;
  categories: {
    [key: string]: {
      count: number;
      total_amount: number;
      total_progress: number;
    };
  };
}

export interface AuthResponse {
  access_token: string;
  user: User;
  message?: string;
}

export interface ApiError {
  error: string;
  message?: string;
}
