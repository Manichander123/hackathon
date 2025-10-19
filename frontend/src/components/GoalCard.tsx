import { useState } from 'react';
import { Trash2, Edit, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface Goal {
  id: string;
  goal_name: string;
  amount: number;
  duration_months: number;
  monthly_target: number;
  progress: number;
  category: string;
  status: string;
  created_at: string;
}

interface GoalCardProps {
  goal: Goal;
  onDelete: (id: string) => void;
  onUpdate: (goal: Goal) => void;
}

export function GoalCard({ goal, onDelete, onUpdate }: GoalCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const progressPercentage = Math.min((goal.progress / goal.amount) * 100, 100);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      savings: 'bg-secondary',
      investment: 'bg-primary',
      purchase: 'bg-accent',
      debt: 'bg-destructive',
      emergency: 'bg-warning',
      education: 'bg-primary',
      retirement: 'bg-secondary',
      other: 'bg-muted',
    };
    return colors[category] || 'bg-muted';
  };

  return (
    <>
      <Card className="bg-gradient-card border-border shadow-md hover:shadow-primary transition-all duration-300 hover:scale-[1.02]">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-xl font-bold text-foreground mb-2">
                {goal.goal_name}
              </CardTitle>
              <Badge className={`${getCategoryColor(goal.category)} text-white`}>
                {goal.category}
              </Badge>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-destructive"
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-secondary" />
              <div>
                <p className="text-muted-foreground text-xs">Target</p>
                <p className="font-semibold text-foreground">
                  ₹{goal.amount.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              <div>
                <p className="text-muted-foreground text-xs">Duration</p>
                <p className="font-semibold text-foreground">{goal.duration_months}m</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-accent" />
              <div>
                <p className="text-muted-foreground text-xs">Monthly</p>
                <p className="font-semibold text-foreground">
                  ₹{goal.monthly_target.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold text-foreground">
                ₹{goal.progress.toLocaleString('en-IN')} / ₹{goal.amount.toLocaleString('en-IN')}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-xs text-right text-muted-foreground">
              {progressPercentage.toFixed(1)}% completed
            </p>
          </div>

          {progressPercentage >= 50 && progressPercentage < 100 && (
            <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
              <p className="text-xs text-success-foreground font-medium">
                🎉 Halfway there! Keep up the great work!
              </p>
            </div>
          )}

          {progressPercentage >= 100 && (
            <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-xs text-primary font-medium">
                ✨ Congratulations! You've reached your goal!
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Goal</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{goal.goal_name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                onDelete(goal.id);
                setShowDeleteDialog(false);
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
