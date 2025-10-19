import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

interface ExtractedGoal {
  amount: number;
  duration_months: number;
  goal_name: string;
  category: string;
  monthly_target: number;
}

interface GoalInputProps {
  onGoalExtracted?: (goal: ExtractedGoal) => void;
}

export function GoalInput({ onGoalExtracted }: GoalInputProps) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState<ExtractedGoal | null>(null);

  const extractGoalFromText = (text: string): ExtractedGoal => {
    // Extract amount (supports formats like ₹1,00,000, 100000, $1000, etc.)
    const amountMatch = text.match(/[₹$]?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/);
    const amount = amountMatch ? parseFloat(amountMatch[1].replace(/,/g, '')) : 0;

    // Extract duration (supports formats like 'in 5 months', 'for 1 year', etc.)
    const durationMatch = text.match(/(?:in|for)\s*(\d+)\s*(month|year)/i);
    let duration_months = 1;
    if (durationMatch) {
      const value = parseInt(durationMatch[1]);
      const unit = durationMatch[2].toLowerCase();
      duration_months = unit === 'year' ? value * 12 : value;
    }

    // Extract goal name (remove amount and duration from text)
    let goal_name = text;
    if (amountMatch) {
      goal_name = goal_name.replace(amountMatch[0], '').trim();
    }
    if (durationMatch) {
      goal_name = goal_name.replace(durationMatch[0], '').trim();
    }
    
    // Clean up goal name
    goal_name = goal_name.replace(/^[^\w]+/, '').replace(/\s+/g, ' ').trim() || 'New Goal';

    // Determine category based on keywords
    const lowerText = text.toLowerCase();
    let category = 'other';
    if (lowerText.includes('trip') || lowerText.includes('vacation') || lowerText.includes('travel')) {
      category = 'travel';
    } else if (lowerText.includes('bike') || lowerText.includes('car') || lowerText.includes('vehicle')) {
      category = 'vehicle';
    } else if (lowerText.includes('laptop') || lowerText.includes('phone') || lowerText.includes('computer')) {
      category = 'electronics';
    } else if (lowerText.includes('house') || lowerText.includes('home')) {
      category = 'property';
    } else if (lowerText.includes('education') || lowerText.includes('course')) {
      category = 'education';
    }

    return {
      amount,
      duration_months,
      goal_name,
      category,
      monthly_target: amount / duration_months,
    };
  };

  const handleExtract = async () => {
    if (!input.trim()) {
      toast.error('Please enter your financial goal');
      return;
    }

    setLoading(true);
    try {
      // Extract goal details from text
      const extractedData = extractGoalFromText(input);
      
      if (extractedData.amount === 0) {
        toast.error('Could not extract amount from your goal. Please include an amount (e.g., ₹50,000)');
        return;
      }

      setExtracted(extractedData);
      onGoalExtracted?.(extractedData);
      toast.success('Goal extracted successfully!');
    } catch (error) {
      console.error('Error extracting goal:', error);
      toast.error('Failed to extract goal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      <Card className="bg-gradient-card border-border shadow-lg">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-sm">Try: "I want to save ₹1,00,000 for a bike in 10 months"</p>
            </div>
            
            <Textarea
              placeholder="Enter your financial goal..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[120px] text-lg resize-none border-border focus:ring-2 focus:ring-primary"
              disabled={loading}
            />

            <Button
              onClick={handleExtract}
              disabled={loading || !input.trim()}
              className="w-full bg-gradient-primary hover:opacity-90 transition-all shadow-primary"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Plan
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {extracted && (
        <Card className="bg-gradient-card border-border shadow-lg animate-fade-in">
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Your Smart Plan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">Goal</p>
                <p className="text-lg font-semibold text-foreground">{extracted.goal_name}</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">Target Amount</p>
                <p className="text-lg font-semibold text-secondary">
                  ₹{extracted.amount.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-lg font-semibold text-foreground">{extracted.duration_months} months</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">Monthly Savings</p>
                <p className="text-lg font-semibold text-primary">
                  ₹{extracted.monthly_target.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 rounded-lg bg-accent/10 border border-accent/20">
              <p className="text-sm font-medium text-accent-foreground">
                💡 <span className="font-semibold">Tip:</span> Set aside ₹
                {extracted.monthly_target.toLocaleString('en-IN')} each month to reach your goal!
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
