import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, TrendingUp, Target as TargetIcon, Award } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Layout } from '@/components/Layout';
import { GoalCard } from '@/components/GoalCard';
import { GoalCharts } from '@/components/GoalCharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { goalsAPI } from '@/services/api';
import { Goal } from '@/types';
import { toast } from 'sonner';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalGoals: 0,
    totalTarget: 0,
    totalSaved: 0,
    completionRate: 0,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchGoals();
    }
  }, [user]);

  const fetchGoals = async () => {
    try {
      const data = await goalsAPI.getAllGoals();
      setGoals(data || []);
      calculateStats(data || []);
    } catch (error: any) {
      console.error('Error fetching goals:', error);
      toast.error(error.message || 'Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (goalsData: Goal[]) => {
    const totalTarget = goalsData.reduce((sum, goal) => sum + goal.amount, 0);
    const totalSaved = goalsData.reduce((sum, goal) => sum + goal.progress, 0);
    const completionRate = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

    setStats({
      totalGoals: goalsData.length,
      totalTarget,
      totalSaved,
      completionRate,
    });
  };

  const handleDeleteGoal = async (id: string) => {
    try {
      await goalsAPI.deleteGoal(id);
      toast.success('Goal deleted successfully');
      fetchGoals();
    } catch (error: any) {
      console.error('Error deleting goal:', error);
      toast.error(error.message || 'Failed to delete goal');
    }
  };

  const handleUpdateGoal = async (goal: Goal) => {
    // Navigate to home page to update the goal
    navigate('/', { state: { editGoal: goal } });
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-background">
          <div className="flex items-center justify-center h-[calc(100vh-80px)]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading your goals...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Your Financial Dashboard
          </h1>
          <p className="text-muted-foreground">Track your goals and watch your savings grow</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-card border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TargetIcon className="h-4 w-4 text-primary" />
                Total Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.totalGoals}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-secondary" />
                Total Target
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">
                ₹{stats.totalTarget.toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Award className="h-4 w-4 text-success" />
                Total Saved
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">
                ₹{stats.totalSaved.toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {stats.completionRate.toFixed(1)}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="mb-8">
          <GoalCharts goals={goals} />
        </div>

        {/* Goals Section */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Your Goals</h2>
          <Button
            onClick={() => navigate('/')}
            className="bg-gradient-primary hover:opacity-90 transition-opacity gap-2"
          >
            <Plus className="h-4 w-4" />
            Create New Goal
          </Button>
        </div>

        {goals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onDelete={handleDeleteGoal}
                onUpdate={handleUpdateGoal}
              />
            ))}
          </div>
        ) : (
          <Card className="bg-gradient-card border-border shadow-md">
            <CardContent className="py-12 text-center">
              <TargetIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">No goals yet</h3>
              <p className="text-muted-foreground mb-6">
                Start your financial journey by creating your first goal
              </p>
              <Button
                onClick={() => navigate('/')}
                className="bg-gradient-primary hover:opacity-90 transition-opacity"
              >
                Create Your First Goal
              </Button>
            </CardContent>
          </Card>
        )}
        </div>
      </div>
    </Layout>
  );
}
