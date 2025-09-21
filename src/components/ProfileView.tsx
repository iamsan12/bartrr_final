import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Star, Award, Users, TrendingUp, Edit } from "lucide-react";

interface ProfileViewProps {
  user: {
    name: string;
    avatar?: string;
    location: string;
    rating: number;
    totalSwaps: number;
    completedSwaps: number;
    communityImpact: number;
    badges: string[];
    skills: Array<{
      name: string;
      type: "offer" | "request";
      category: string;
    }>;
  };
  onEditProfile: () => void;
}

export function ProfileView({ user, onEditProfile }: ProfileViewProps) {
  return (
    <div className="space-y-6 pb-20">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex items-center space-x-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback 
              className="text-lg"
              style={{ 
                backgroundColor: 'var(--color-pastel-purple)', 
                color: 'var(--color-pastel-purple-text)' 
              }}
            >
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-xl font-medium">{user.name}</h2>
            <p className="text-muted-foreground">{user.location}</p>
            <div className="flex items-center space-x-1 mt-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{user.rating}</span>
              <span className="text-muted-foreground">({user.totalSwaps} swaps)</span>
            </div>
          </div>
          <Button 
            size="sm" 
            className="bg-purple-600 hover:bg-purple-700"
            onClick={onEditProfile}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-medium text-primary">{user.completedSwaps}</div>
          <div className="text-sm text-muted-foreground">Completed</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-medium text-primary">{user.communityImpact}</div>
          <div className="text-sm text-muted-foreground">Impact Score</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-medium text-primary">{user.badges.length}</div>
          <div className="text-sm text-muted-foreground">Badges</div>
        </Card>
      </div>

      {/* Badges */}
      <Card className="p-4">
        <h3 className="font-medium mb-3 flex items-center">
          <Award className="w-4 h-4 mr-2" />
          Achievements
        </h3>
        <div className="flex flex-wrap gap-2">
          {user.badges.map((badge, index) => (
            <span 
              key={index}
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ 
                backgroundColor: 'var(--color-skill-green)', 
                color: 'var(--color-skill-green-text)' 
              }}
            >
              {badge}
            </span>
          ))}
        </div>
      </Card>

      {/* Skills */}
      <Card className="p-4">
        <h3 className="font-medium mb-3 flex items-center">
          <Users className="w-4 h-4 mr-2" />
          My Skills
        </h3>
        <div className="space-y-2">
          {user.skills.map((skill, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded border border-border">
              <div>
                <span className="font-medium">{skill.name}</span>
                <Badge variant="outline" className="ml-2 text-xs">
                  {skill.category}
                </Badge>
              </div>
              <span 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: skill.type === "offer" ? 'var(--color-skill-green)' : 'var(--color-skill-blue)', 
                  color: skill.type === "offer" ? 'var(--color-skill-green-text)' : 'var(--color-skill-blue-text)' 
                }}
              >
                {skill.type === "offer" ? "Offering" : "Seeking"}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Community Impact */}
      <Card className="p-4">
        <h3 className="font-medium mb-3 flex items-center">
          <TrendingUp className="w-4 h-4 mr-2" />
          Community Impact
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Skills Shared</span>
            <span className="font-medium">{user.completedSwaps}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">People Helped</span>
            <span className="font-medium">{user.completedSwaps}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Hours Contributed</span>
            <span className="font-medium">{user.completedSwaps * 1.5}h</span>
          </div>
        </div>
      </Card>
    </div>
  );
}