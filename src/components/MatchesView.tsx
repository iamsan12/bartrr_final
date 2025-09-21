import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { MatchModal } from "./MatchModal";
import { MessageCircle, CheckCircle, Clock } from "lucide-react";

interface Match {
  id: string;
  user: {
    name: string;
    avatar?: string;
  };
  mySkill: string;
  theirSkill: string;
  status: "matched" | "confirmed" | "completed";
  lastMessage?: string;
  timestamp: string;
  unreadCount?: number;
}

interface MatchesViewProps {
  matches: Match[];
  onMatchClick: (match: Match) => void;
}

export function MatchesView({ matches, onMatchClick }: MatchesViewProps) {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMatchClick = (match: Match) => {
    setSelectedMatch(match);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMatch(null);
  };

  const handleStartChat = () => {
    if (selectedMatch) {
      onMatchClick(selectedMatch);
      closeModal();
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default";
      case "completed":
        return "secondary";
      default:
        return "outline";
    }
  };

  if (matches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <MessageCircle className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="font-medium text-lg mb-2">No matches yet</h3>
        <p className="text-muted-foreground text-sm">
          Start browsing skills to find your first match!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-20">
      {matches.map((match) => (
        <div
          key={match.id}
          onClick={() => handleMatchClick(match)}
          className="bg-card border border-border rounded-lg p-4 cursor-pointer hover:bg-accent/50 transition-colors"
        >
          <div className="flex items-start space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={match.user.avatar} alt={match.user.name} />
              <AvatarFallback 
                style={{ 
                  backgroundColor: 'var(--color-pastel-purple)', 
                  color: 'var(--color-pastel-purple-text)' 
                }}
              >
                {match.user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium truncate">{match.user.name}</h3>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(match.status)}
                  <span className="text-xs text-muted-foreground">{match.timestamp}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-sm mb-2">
                <span className="text-muted-foreground">Your {match.mySkill}</span>
                <span className="text-muted-foreground">⇄</span>
                <span className="text-muted-foreground">Their {match.theirSkill}</span>
              </div>
              
              {match.lastMessage && (
                <p className="text-sm text-muted-foreground truncate mb-2">
                  {match.lastMessage}
                </p>
              )}
              
              <div className="flex items-center justify-between">
                <span 
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ 
                    backgroundColor: match.status === "confirmed" ? 'var(--color-skill-green)' : match.status === "completed" ? 'var(--color-skill-blue)' : 'var(--color-purple-light)', 
                    color: match.status === "confirmed" ? 'var(--color-skill-green-text)' : match.status === "completed" ? 'var(--color-skill-blue-text)' : '#6b46c1' 
                  }}
                >
                  {match.status}
                </span>
                {match.unreadCount && match.unreadCount > 0 && (
                  <div className="bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {match.unreadCount}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Match Detail Modal */}
      {selectedMatch && (
        <MatchModal
          isOpen={isModalOpen}
          onClose={closeModal}
          match={selectedMatch}
          onStartChat={handleStartChat}
        />
      )}
    </div>
  );
}