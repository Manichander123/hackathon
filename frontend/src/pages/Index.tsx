import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { GoalInput } from '@/components/GoalInput';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { goalsAPI } from '@/services/api';
import { toast } from 'sonner';

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const handleGoalExtracted = async (goalData: any) => {
    if (!user) {
      toast.error('Please sign in to save goals');
      navigate('/auth');
      return;
    }

    setSaving(true);
    try {
      await goalsAPI.createGoal({
        goal_name: goalData.goal_name,
        amount: goalData.amount,
        duration_months: goalData.duration_months,
        category: goalData.category || 'other',
        notes: goalData.notes || '',
      });

      toast.success('Goal saved successfully! 🎉');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (error: any) {
      console.error('Error saving goal:', error);
      toast.error(error.message || 'Failed to save goal');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
              Turn Financial Goals into Action Plans
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simply describe your goal in plain language, and SmartGoal will create a personalized savings plan
            </p>
          </div>

          <GoalInput onGoalExtracted={handleGoalExtracted} />

          {user && (
            <div className="text-center mt-8">
              <Button onClick={() => navigate('/dashboard')} variant="outline" size="lg">
                View My Goals
              </Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Index;
