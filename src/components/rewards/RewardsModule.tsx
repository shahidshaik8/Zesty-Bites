import { useState } from "react";
import { Gift, Flame, Star, Users, Clock, Wallet, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface RewardTask {
  id: string;
  title: string;
  description: string;
  points: number;
  progress: number;
  total: number;
  icon: React.ComponentType<{ className?: string }>;
  completed: boolean;
}

interface Coupon {
  id: string;
  title: string;
  description: string;
  points: number;
  discount: string;
  expiresIn: string;
}

const rewardTasks: RewardTask[] = [
  {
    id: "1",
    title: "Daily Login Streak",
    description: "Login for 7 consecutive days",
    points: 100,
    progress: 5,
    total: 7,
    icon: Flame,
    completed: false
  },
  {
    id: "2", 
    title: "Invite Friends",
    description: "Invite 3 friends to ZestyBites",
    points: 500,
    progress: 1,
    total: 3,
    icon: Users,
    completed: false
  },
  {
    id: "3",
    title: "Weekly Orders",
    description: "Order 3 times this week",
    points: 200,
    progress: 3,
    total: 3,
    icon: Clock,
    completed: true
  }
];

const availableCoupons: Coupon[] = [
  {
    id: "1",
    title: "Free Delivery",
    description: "No delivery charges on next order",
    points: 150,
    discount: "₹49 OFF",
    expiresIn: "7 days"
  },
  {
    id: "2",
    title: "25% Off",
    description: "Up to ₹100 off on orders above ₹400",
    points: 300,
    discount: "25% OFF",
    expiresIn: "14 days"
  },
  {
    id: "3",
    title: "Dessert Special",
    description: "Get any dessert for just ₹99",
    points: 250,
    discount: "Special Price",
    expiresIn: "5 days"
  }
];

export const RewardsModule = () => {
  const [userPoints, setUserPoints] = useState(1250);
  const currentStreak = 5;
  const maxStreak = 7;

  const claimReward = (taskId: string, points: number) => {
    setUserPoints(prev => prev + points);
    // Update task completion status
  };

  const redeemCoupon = (couponId: string, points: number) => {
    if (userPoints >= points) {
      setUserPoints(prev => prev - points);
      // Add coupon to user's wallet
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header with Points Wallet */}
      <div className="glass-strong rounded-2xl p-6 border border-glass-border/30">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-display gradient-text">Rewards</h2>
          <div className="flex items-center space-x-2 glass-light rounded-full px-4 py-2">
            <Wallet className="w-5 h-5 text-neon-orange" />
            <span className="font-bold text-foreground">{userPoints.toLocaleString()}</span>
            <span className="text-muted-foreground text-sm">points</span>
          </div>
        </div>

        {/* Daily Streak Tracker */}
        <div className="glass-light rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-neon-orange animate-pulse" />
              <span className="font-semibold text-foreground">Daily Streak</span>
            </div>
            <span className="text-sm text-muted-foreground">{currentStreak}/{maxStreak} days</span>
          </div>
          
          <Progress value={(currentStreak / maxStreak) * 100} className="h-2" />
          
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Keep it up! 🔥</span>
            <span>+100 points when complete</span>
          </div>
        </div>
      </div>

      {/* Earn Points Tasks */}
      <Card className="glass border-glass-border/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-foreground">
            <Star className="w-5 h-5 text-neon-pink" />
            <span>Earn Points</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {rewardTasks.map((task) => {
            const IconComponent = task.icon;
            const progressPercent = (task.progress / task.total) * 100;
            
            return (
              <div key={task.id} className="glass-light rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 glass rounded-full flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-neon-cyan" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{task.title}</h4>
                      <p className="text-muted-foreground text-sm">{task.description}</p>
                    </div>
                  </div>
                  
                  <Badge variant="outline" className="glass text-neon-orange border-neon-orange/30">
                    +{task.points} pts
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">{task.progress}/{task.total}</span>
                  </div>
                  <Progress value={progressPercent} className="h-2" />
                </div>

                {task.completed && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full bg-gradient-primary text-white border-0 hover:shadow-glow"
                    onClick={() => claimReward(task.id, task.points)}
                  >
                    Claim Reward
                  </Button>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Redeem Coupons */}
      <Card className="glass border-glass-border/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-foreground">
            <Gift className="w-5 h-5 text-neon-purple" />
            <span>Redeem Rewards</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {availableCoupons.map((coupon) => (
            <div key={coupon.id} className="glass-light rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-foreground">{coupon.title}</h4>
                  <p className="text-muted-foreground text-sm">{coupon.description}</p>
                </div>
                <div className="text-right">
                  <Badge className="bg-gradient-primary text-white mb-1">
                    {coupon.discount}
                  </Badge>
                  <p className="text-xs text-muted-foreground">Expires in {coupon.expiresIn}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Cost: {coupon.points} points
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={userPoints < coupon.points}
                  className={`${
                    userPoints >= coupon.points 
                      ? "glass-neon border-neon-cyan/30 text-white hover:shadow-glow" 
                      : "glass text-muted-foreground border-glass-border/30"
                  }`}
                  onClick={() => redeemCoupon(coupon.id, coupon.points)}
                >
                  {userPoints >= coupon.points ? "Redeem" : "Not enough points"}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};