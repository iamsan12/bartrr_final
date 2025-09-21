import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, MapPin, Star, MessageCircle, Users, Camera } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';

interface SkillCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  skill: {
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
  };
  onMatch: () => void;
}

// Sample images based on skill categories
const getSkillImages = (skillName: string, category: string) => {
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
  } else if (skillLower.includes('cooking') || skillLower.includes('baking')) {
    return [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1556909045-ca596661af3f?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop'
    ];
  } else if (skillLower.includes('garden') || skillLower.includes('plant')) {
    return [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1503475398878-c65e2f5c8b22?w=400&h=300&fit=crop'
    ];
  }
  
  // Default images for general skills
  return [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop'
  ];
};

export function SkillCardModal({ isOpen, onClose, skill, onMatch }: SkillCardModalProps) {

  const defaultCanHelpWith = ["Excel", "Data Analysis", "Spreadsheets"];
  const defaultLookingFor = ["Guitar Lessons", "Music Theory"];
  const defaultConnections = 24;
  const defaultResponseTime = "Usually responds in ~1 hour";

  const skillImages = getSkillImages(skill.skill, skill.category);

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
            className="relative bg-white rounded-2xl shadow-2xl max-w-md mx-4 max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 hover:bg-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Skill Images */}
        <div className="relative">
          <div className="grid grid-cols-3 gap-1 p-1">
            {skillImages.map((image, index) => (
              <div key={index} className="aspect-square rounded-lg overflow-hidden">
                <img
                  src={image}
                  alt={`${skill.skill} example ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
            <Camera className="w-3 h-3" />
            <span>{skillImages.length}</span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-start space-x-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={skill.user.avatar} alt={skill.user.name} />
              <AvatarFallback 
                className="text-lg font-medium"
                style={{ 
                  backgroundColor: 'var(--color-pastel-purple)', 
                  color: 'var(--color-pastel-purple-text)' 
                }}
              >
                {skill.user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-medium text-lg">{skill.user.name}</h3>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground mb-1">
                <MapPin className="w-3 h-3" />
                <span>{skill.user.location}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Users className="w-3 h-3" />
                  <span>{skill.user.connections || defaultConnections} connections</span>
                </div>
                <div className="flex items-center space-x-1 text-yellow-500">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{skill.user.rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Skill Title */}
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">{skill.skill}</h2>
            <p className="text-muted-foreground mb-3">{skill.description}</p>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <MessageCircle className="w-4 h-4" />
              <span>{skill.user.responseTime || defaultResponseTime}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium mb-2">Can Help With</p>
              <div className="flex flex-wrap gap-2">
                {(skill.user.canHelpWith || defaultCanHelpWith).map((skillItem, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: 'var(--color-skill-green)', 
                      color: 'var(--color-skill-green-text)' 
                    }}
                  >
                    {skillItem}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Looking For</p>
              <div className="flex flex-wrap gap-2">
                {(skill.user.lookingFor || defaultLookingFor).map((skillItem, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: 'var(--color-skill-blue)', 
                      color: 'var(--color-skill-blue-text)' 
                    }}
                  >
                    {skillItem}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{skill.duration}</span>
            </div>
            <Button 
              onClick={() => {
                onMatch();
                onClose();
              }}
              className="bg-purple-600 hover:bg-purple-700 px-6"
            >
              Connect
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
}