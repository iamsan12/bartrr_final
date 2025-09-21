import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Clock, MapPin, Star, MessageCircle, Users } from "lucide-react";

interface SkillCardProps {
  id: string;
  user: {
    name: string;
    avatar?: string;
    rating: number;
    location: string;
    connections?: number;
    responseTime?: string;
    canHelpWith?: string[];
    lookingFor?: string[];
  };
  skill: string;
  description: string;
  duration: string;
  type: "offer" | "request";
  category: string;
  onMatch: () => void;
}

export function SkillCard({ user, skill, description, duration, type, category, onMatch }: SkillCardProps) {
  const defaultCanHelpWith = ["Excel", "Data Analysis", "Spreadsheets"];
  const defaultLookingFor = ["Guitar Lessons", "Music Theory"];
  const defaultConnections = 24;
  const defaultResponseTime = "Usually responds in ~1 hour";

  return (
    <div className="bg-[rgba(255,255,255,1)] rounded-xl shadow-lg p-6 space-y-4 max-w-sm mx-auto">
      <div className="flex items-start space-x-4">
        <Avatar className="w-16 h-16">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback 
            className="text-lg font-medium"
            style={{ 
              backgroundColor: 'var(--color-pastel-purple)', 
              color: 'var(--color-pastel-purple-text)' 
            }}
          >
            {user.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-medium text-lg">{user.name}</h3>
          <div className="flex items-center space-x-1 text-sm text-muted-foreground mb-1">
            <MapPin className="w-3 h-3" />
            <span>{user.location}</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="flex items-center space-x-1 text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>{user.connections || defaultConnections} connections</span>
            </div>
            <div className="flex items-center space-x-1 text-yellow-500">
              <Star className="w-3 h-3 fill-current" />
              <span>{user.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">{description}</p>
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          <MessageCircle className="w-3 h-3" />
          <span>{user.responseTime || defaultResponseTime}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium mb-2">Can Help With</p>
          <div className="flex flex-wrap gap-2">
            {(user.canHelpWith || defaultCanHelpWith).map((skill, index) => (
              <span 
                key={index}
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: 'var(--color-skill-green)', 
                  color: 'var(--color-skill-green-text)' 
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Looking For</p>
          <div className="flex flex-wrap gap-2">
            {(user.lookingFor || defaultLookingFor).map((skill, index) => (
              <span 
                key={index}
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: 'var(--color-skill-blue)', 
                  color: 'var(--color-skill-blue-text)' 
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{duration}</span>
        </div>
        <Button size="sm" onClick={onMatch} className="bg-purple-600 hover:bg-purple-700">
          Connect
        </Button>
      </div>
    </div>
  );
}