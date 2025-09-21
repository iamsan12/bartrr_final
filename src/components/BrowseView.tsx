import { useState, useEffect } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { SkillCard } from "./SkillCard";
import { SkillCardModal } from "./SkillCardModal";
import SwipeStack from "./SwipeStack";
import Dock from "./Dock";
import { Search, Filter, SlidersHorizontal, MapPin, Users, Star, Clock } from "lucide-react";
import LogoLoop from "./LogoLoop";
import { toast } from "sonner@2.0.3";

interface Skill {
  id: string;
  user: {
    name: string;
    avatar?: string;
    rating: number;
    location: string;
    connections: number;
    responseTime: string;
  };
  skill: string;
  description: string;
  duration: string;
  type: "offer" | "request";
  category: string;
}

type SortOption = 'distance' | 'connections' | 'rating' | 'timing';

interface BrowseViewProps {
  skills: Skill[];
  onMatch: (skillId: string) => void;
  onReject?: (skillId: string) => void;
}

export function BrowseView({ skills, onMatch, onReject }: BrowseViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('distance');
  const [showSortDock, setShowSortDock] = useState(false);

  const categories = Array.from(new Set(skills.map(s => s.category)));

  // Create skills data for the LogoLoop
  const skillsForLoop = skills.map(skill => ({
    node: (
      <div className="flex items-center gap-2 px-3 py-1 rounded-full text-sm" 
           style={{ 
             backgroundColor: skill.type === 'offer' ? 'var(--color-skill-green)' : 'var(--color-skill-blue)',
             color: skill.type === 'offer' ? 'var(--color-skill-green-text)' : 'var(--color-skill-blue-text)'
           }}>
        <span>{skill.skill}</span>
        <span className="opacity-60">•</span>
        <span className="opacity-80">{skill.duration}</span>
      </div>
    ),
    title: skill.skill,
    ariaLabel: `${skill.skill} - ${skill.type === 'offer' ? 'Available' : 'Requested'} for ${skill.duration}`
  }));

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.skill.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || skill.category === selectedCategory;
    const matchesType = !selectedType || skill.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  // Sort skills based on selected criteria
  const sortedSkills = [...filteredSkills].sort((a, b) => {
    switch (sortBy) {
      case 'distance': {
        const distanceA = parseFloat(a.user.location.match(/[\d.]+/)?.[0] || '999');
        const distanceB = parseFloat(b.user.location.match(/[\d.]+/)?.[0] || '999');
        return distanceA - distanceB;
      }
      case 'connections':
        return b.user.connections - a.user.connections;
      case 'rating':
        return b.user.rating - a.user.rating;
      case 'timing': {
        const timeA = parseInt(a.duration.match(/\d+/)?.[0] || '999');
        const timeB = parseInt(b.duration.match(/\d+/)?.[0] || '999');
        return timeA - timeB;
      }
      default:
        return 0;
    }
  });

  const currentSkill = sortedSkills[currentSkillIndex];

  // Reset skill index when filters change
  useEffect(() => {
    setCurrentSkillIndex(0);
  }, [searchTerm, selectedCategory, selectedType]);

  const handleSwipeLeft = () => {
    if (!currentSkill || filteredSkills.length === 0) return;
    
    if (onReject) {
      onReject(currentSkill.id);
      toast.error(`Passed on ${currentSkill.user.name}'s ${currentSkill.skill}`, {
        description: "Keep swiping to find your perfect match!"
      });
    }
    nextSkill();
  };

  const handleSwipeRight = () => {
    if (!currentSkill || filteredSkills.length === 0) return;
    
    onMatch(currentSkill.id);
    nextSkill();
  };

  const nextSkill = () => {
    setCurrentSkillIndex(prev => {
      const nextIndex = prev + 1;
      return nextIndex < sortedSkills.length ? nextIndex : 0;
    });
  };

  const handleSort = (option: SortOption) => {
    setSortBy(option);
    setCurrentSkillIndex(0);
    setShowSortDock(false);
    
    const sortLabels = {
      distance: 'Distance',
      connections: 'Connections',
      rating: 'Rating',
      timing: 'Timing'
    };
    
    toast.success(`Sorted by ${sortLabels[option]}`, {
      description: "Skills have been reorganized based on your preference"
    });
  };

  const sortItems = [
    { 
      icon: <MapPin size={18} />, 
      label: 'Distance', 
      onClick: () => handleSort('distance')
    },
    { 
      icon: <Users size={18} />, 
      label: 'Connections', 
      onClick: () => handleSort('connections')
    },
    { 
      icon: <Star size={18} />, 
      label: 'Rating', 
      onClick: () => handleSort('rating')
    },
    { 
      icon: <Clock size={18} />, 
      label: 'Timing', 
      onClick: () => handleSort('timing')
    },
  ];

  const handleCardTap = () => {
    if (currentSkill) {
      setSelectedSkill(currentSkill);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSkill(null);
  };

  const handleModalMatch = () => {
    if (selectedSkill) {
      onMatch(selectedSkill.id);
      nextSkill();
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#6b46c1' }} />
        <Input
          placeholder="Search skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
          style={{ backgroundColor: 'var(--color-purple-light)', color: '#6b46c1' }}
        />
      </div>

      {/* Auto-looping Skills Display */}
      <div className="mb-6">
        <div className="h-12 bg-white rounded-lg border border-border overflow-hidden">
          <LogoLoop
            logos={skillsForLoop}
            speed={60}
            direction="left"
            logoHeight={32}
            gap={16}
            pauseOnHover={true}
            fadeOut={true}
            fadeOutColor="#ffffff"
            ariaLabel="Available skills in your neighborhood"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Skills available in your neighborhood • Tap to search specific skills
        </p>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {sortedSkills.length} skill{sortedSkills.length !== 1 ? 's' : ''} found
          {sortBy !== 'distance' && (
            <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
              Sorted by {sortBy}
            </span>
          )}
        </p>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setShowSortDock(!showSortDock)}
          className={showSortDock ? "bg-purple-100 text-purple-700" : ""}
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Sort
        </Button>
      </div>

      {/* Swipeable Skills Stack */}
      <div className="relative min-h-[500px] flex items-center justify-center">
        {sortedSkills.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No skills found matching your criteria.</p>
            <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : currentSkill ? (
          <SwipeStack
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
            onTap={handleCardTap}
            sensitivity={120}
          >
            <SkillCard
              key={currentSkill.id}
              {...currentSkill}
              onMatch={() => handleSwipeRight()}
            />
          </SwipeStack>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">You've seen all available skills!</p>
            <p className="text-sm text-muted-foreground mt-1">Try adjusting your search to see more.</p>
          </div>
        )}
      </div>

      {/* Swipe Instructions */}
      {currentSkill && (
        <div className="text-center text-sm text-muted-foreground mt-4">
          <p>Swipe left to pass • Tap to view details • Swipe right to connect</p>
        </div>
      )}

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <SkillCardModal
          isOpen={isModalOpen}
          onClose={closeModal}
          skill={selectedSkill}
          onMatch={handleModalMatch}
        />
      )}

      {/* Sort Dock Overlay */}
      {showSortDock && (
        <>
          {/* Backdrop overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-20 z-40"
            onClick={() => setShowSortDock(false)}
          />
          
          {/* Sort Dock */}
          <Dock 
            items={sortItems}
            panelHeight={68}
            baseItemSize={50}
            magnification={70}
          />
        </>
      )}
    </div>
  );
}