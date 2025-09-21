import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Calendar, MapPin, Star, Camera } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: {
    id: string;
    user: { name: string; avatar?: string };
    mySkill: string;
    theirSkill: string;
    status: "matched" | "confirmed" | "completed";
    lastMessage: string;
    timestamp: string;
    unreadCount: number;
  };
  onStartChat: () => void;
}

// Sample images based on skills
const getSkillImages = (skillName: string) => {
  const skillLower = skillName.toLowerCase();
  
  if (skillLower.includes('excel') || skillLower.includes('data')) {
    return [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=300&fit=crop'
    ];
  } else if (skillLower.includes('bike') || skillLower.includes('repair')) {
    return [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1544191696-15693072ce2b?w=400&h=300&fit=crop'
    ];
  } else if (skillLower.includes('guitar') || skillLower.includes('music')) {
    return [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400&h=300&fit=crop'
    ];
  } else if (skillLower.includes('photography') || skillLower.includes('photo')) {
    return [
      'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1554048612-b6a482b224ce?w=400&h=300&fit=crop'
    ];
  }
  
  // Default images
  return [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop'
  ];
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'matched':
      return { bg: 'var(--color-skill-blue)', text: 'var(--color-skill-blue-text)' };
    case 'confirmed':
      return { bg: 'var(--color-skill-green)', text: 'var(--color-skill-green-text)' };
    case 'completed':
      return { bg: 'var(--color-pastel-purple)', text: 'var(--color-pastel-purple-text)' };
    default:
      return { bg: 'var(--color-skill-blue)', text: 'var(--color-skill-blue-text)' };
  }
};

export function MatchModal({ isOpen, onClose, match, onStartChat }: MatchModalProps) {
  const theirSkillImages = getSkillImages(match.theirSkill);
  const mySkillImages = getSkillImages(match.mySkill);
  const statusColors = getStatusColor(match.status);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal Content */}
          <motion.div
            className="relative bg-white dark:bg-card rounded-2xl shadow-2xl max-w-md mx-4 max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 hover:bg-white dark:bg-black/90 dark:hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Match Content */}
            <div className="p-6 space-y-6">
              {/* User Info */}
              <div className="text-center">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src={match.user.avatar} alt={match.user.name} />
                  <AvatarFallback 
                    className="text-2xl font-medium"
                    style={{ 
                      backgroundColor: 'var(--color-pastel-purple)', 
                      color: 'var(--color-pastel-purple-text)' 
                    }}
                  >
                    {match.user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-semibold text-foreground mb-2">{match.user.name}</h2>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium capitalize"
                    style={{ 
                      backgroundColor: statusColors.bg, 
                      color: statusColors.text 
                    }}
                  >
                    {match.status}
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>0.5 miles away</span>
                  </div>
                </div>
              </div>

              {/* Skill Exchange */}
              <div className="space-y-4">
                <h3 className="font-medium text-center text-foreground">Skill Exchange</h3>
                
                {/* Their Skill */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">They're offering:</p>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{match.theirSkill}</h4>
                      <div className="flex -space-x-1">
                        {theirSkillImages.slice(0, 3).map((image, index) => (
                          <div key={index} className="w-8 h-8 rounded-full overflow-hidden border-2 border-white">
                            <img src={image} alt="" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                      <span>4.8 rating • 1 hour sessions</span>
                    </div>
                  </div>
                </div>

                {/* Exchange Arrow */}
                <div className="flex justify-center">
                  <div className="bg-purple-100 dark:bg-purple-900 rounded-full p-2">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                  </div>
                </div>

                {/* My Skill */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">You're offering:</p>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{match.mySkill}</h4>
                      <div className="flex -space-x-1">
                        {mySkillImages.slice(0, 3).map((image, index) => (
                          <div key={index} className="w-8 h-8 rounded-full overflow-hidden border-2 border-white">
                            <img src={image} alt="" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                      <span>Your skill • Flexible timing</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Last Message */}
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-foreground">Latest Message</span>
                  <span className="text-xs text-muted-foreground">{match.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground">{match.lastMessage}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button 
                  onClick={onStartChat}
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Continue Chat
                </Button>
                {match.status === 'confirmed' && (
                  <Button variant="outline" className="flex-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}