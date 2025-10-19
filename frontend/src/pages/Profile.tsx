import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, Award, Target } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { goalsAPI } from '@/services/api';
import { toast } from 'sonner';

export default function Profile() {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [goals, setGoals] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchProfileData();
    }
  }, [user]);

  const fetchProfileData = async () => {
    try {
      const goalsData = await goalsAPI.getAllGoals();
      setGoals(goalsData || []);
      
      // Generate achievements based on goals
      const generatedAchievements = [];
      if (goalsData.length > 0) {
        generatedAchievements.push({ type: 'first_goal', earned_at: goalsData[0].created_at });
      }
      const completedGoals = goalsData.filter((g: any) => g.is_completed);
      if (completedGoals.length > 0) {
        generatedAchievements.push({ type: 'goal_completed', earned_at: completedGoals[0].updated_at });
      }
      setAchievements(generatedAchievements);
    } catch (error: any) {
      console.error('Error fetching profile:', error);
      toast.error(error.message || 'Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (email: string) => {
    return email.charAt(0).toUpperCase();
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getBadgeInfo = (badgeType: string) => {
    const badges: Record<string, { icon: string; label: string; color: string }> = {
      first_goal: { icon: '🎯', label: 'First Goal Created', color: 'bg-primary' },
      goal_completed: { icon: '✅', label: 'Goal Completed', color: 'bg-success' },
      on_track: { icon: '📈', label: 'On Track Saver', color: 'bg-secondary' },
      halfway: { icon: '🎉', label: 'Halfway Hero', color: 'bg-accent' },
      streak_7: { icon: '🔥', label: '7 Day Streak', color: 'bg-warning' },
      streak_30: { icon: '💪', label: '30 Day Streak', color: 'bg-destructive' },
    };
    return badges[badgeType] || { icon: '🏆', label: badgeType, color: 'bg-muted' };
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-background">
          <div className="flex items-center justify-center h-[calc(100vh-80px)]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading profile...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const completedGoals = goals.filter(g => g.progress >= g.amount).length;
  const totalProgress = goals.reduce((sum, g) => sum + g.progress, 0);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Header */}
          <Card className="bg-gradient-card border-border shadow-lg">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <Avatar className="h-24 w-24 border-4 border-primary">
                  <AvatarFallback className="bg-gradient-primary text-white text-3xl">
                    {getInitials(user?.email || 'U')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-bold mb-2 text-foreground">
                    {user?.name || 'User'}
                  </h1>
                  <div className="flex flex-col md:flex-row gap-4 text-muted-foreground">
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                      <Mail className="h-4 w-4" />
                      <span className="text-sm">{user?.email}</span>
                    </div>
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">Joined {user?.created_at && formatDate(user.created_at)}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={signOut}
                  variant="outline"
                  className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-card border-border shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  Active Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{goals.length}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Award className="h-4 w-4 text-success" />
                  Completed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-success">{completedGoals}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Award className="h-4 w-4 text-secondary" />
                  Total Saved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-secondary">
                  ₹{totalProgress.toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements */}
          <Card className="bg-gradient-card border-border shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              {achievements.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {achievements.map((achievement, index) => {
                    const badgeInfo = getBadgeInfo(achievement.type);
                    return (
                      <div
                        key={index}
                        className="flex flex-col items-center gap-2 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="text-4xl">{badgeInfo.icon}</div>
                        <Badge className={`${badgeInfo.color} text-white`}>
                          {badgeInfo.label}
                        </Badge>
                        <p className="text-xs text-muted-foreground text-center">
                          {formatDate(achievement.earned_at)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Award className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Start achieving your goals to earn badges!</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Motivational Section */}
          <Card className="bg-gradient-primary text-white border-0 shadow-primary">
            <CardContent className="py-8 text-center">
              <h3 className="text-2xl font-bold mb-2">Keep Going! 💪</h3>
              <p className="text-white/90">
                You're on your way to financial success. Every small step counts!
              </p>
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </Layout>
  );
}
