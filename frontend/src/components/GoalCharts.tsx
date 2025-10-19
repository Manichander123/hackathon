import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface Goal {
  id: string;
  goal_name: string;
  amount: number;
  progress: number;
  category: string;
}

interface GoalChartsProps {
  goals: Goal[];
}

const COLORS = {
  savings: 'hsl(173, 80%, 40%)',
  investment: 'hsl(217, 91%, 45%)',
  purchase: 'hsl(191, 85%, 50%)',
  debt: 'hsl(0, 72%, 51%)',
  emergency: 'hsl(38, 92%, 50%)',
  education: 'hsl(217, 91%, 55%)',
  retirement: 'hsl(173, 80%, 45%)',
  other: 'hsl(220, 15%, 45%)',
};

export function GoalCharts({ goals }: GoalChartsProps) {
  // Prepare data for category distribution (Pie Chart)
  const categoryData = goals.reduce((acc: any[], goal) => {
    const existing = acc.find(item => item.name === goal.category);
    if (existing) {
      existing.value += goal.amount;
    } else {
      acc.push({
        name: goal.category,
        value: goal.amount,
      });
    }
    return acc;
  }, []);

  // Prepare data for progress comparison (Bar Chart)
  const progressData = goals.map(goal => ({
    name: goal.goal_name.length > 15 ? goal.goal_name.substring(0, 15) + '...' : goal.goal_name,
    target: goal.amount,
    saved: goal.progress,
    percentage: Math.min((goal.progress / goal.amount) * 100, 100),
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Category Distribution */}
      <Card className="bg-gradient-card border-border shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-lg">Goal Distribution</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || COLORS.other} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              <p>No goals yet. Create your first goal to see insights!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Progress Comparison */}
      <Card className="bg-gradient-card border-border shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-lg">Savings Progress</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {progressData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                <Legend />
                <Bar dataKey="target" fill="hsl(217, 91%, 45%)" name="Target Amount" />
                <Bar dataKey="saved" fill="hsl(173, 80%, 40%)" name="Amount Saved" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              <p>No goals yet. Create your first goal to see insights!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
