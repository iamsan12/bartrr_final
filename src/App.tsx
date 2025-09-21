import { useState } from "react";
import { BottomNavigation } from "./components/BottomNavigation";
import { BrowseView } from "./components/BrowseView";
import { MySkillsView } from "./components/MySkillsView";
import { MatchesView } from "./components/MatchesView";
import { ProfileView } from "./components/ProfileView";
import { EditProfileView } from "./components/EditProfileView";
import { ChatInterface } from "./components/ChatInterface";
import { toast } from "sonner@2.0.3";
import { Bell, User } from "lucide-react";
import { Progress } from "./components/ui/progress";
import logoImage from 'figma:asset/ea73f10ba64e6d46eadec600586d7111ef084b91.png';

// Mock data
const mockSkills = [
  {
    id: "1",
    user: { 
      name: "Sarah Chen", 
      rating: 4.8, 
      location: "2 blocks away",
      connections: 32,
      responseTime: "Usually responds in ~30 minutes",
      canHelpWith: ["Excel", "Data Analysis", "Spreadsheets"],
      lookingFor: ["Guitar Lessons", "Music Theory"]
    },
    skill: "Excel Tutoring",
    description: "I'm passionate about helping others master Excel! I've been using it professionally for 5 years and love teaching advanced formulas and data visualization.",
    duration: "1 hour",
    type: "offer" as const,
    category: "Technology"
  },
  {
    id: "2",
    user: { 
      name: "Mike Rodriguez", 
      rating: 4.9, 
      location: "0.5 miles away",
      connections: 18,
      responseTime: "Usually responds in ~2 hours",
      canHelpWith: ["Bike Repair", "Maintenance", "Tools"],
      lookingFor: ["Spanish Tutoring", "Language Exchange"]
    },
    skill: "Bike Repair",
    description: "Local bike enthusiast with 10+ years of experience. I run a small repair shop and love helping fellow cyclists keep their rides in perfect condition.",
    duration: "1 hour",
    type: "offer" as const,
    category: "Home & Garden"
  },
  {
    id: "3",
    user: { 
      name: "Emma Wilson", 
      rating: 4.7, 
      location: "1 block away",
      connections: 24,
      responseTime: "Usually responds in ~1 hour",
      canHelpWith: ["Guitar", "Music Theory", "Songwriting"],
      lookingFor: ["Photography", "Photo Editing", "Lightroom"]
    },
    skill: "Guitar Lessons",
    description: "Music teacher with a gentle approach to learning. I specialize in acoustic guitar and love helping beginners find their musical voice.",
    duration: "1 hour",
    type: "offer" as const,
    category: "Creative"
  }
];

const mockMatches = [
  {
    id: "1",
    user: { name: "Mike Rodriguez" },
    mySkill: "Excel Tutoring",
    theirSkill: "Bike Repair",
    status: "matched" as const,
    lastMessage: "Sounds like a plan! Let's confirm the swap.",
    timestamp: "2:38 PM",
    unreadCount: 1
  },
  {
    id: "2",
    user: { name: "Emma Wilson" },
    mySkill: "Photography Help",
    theirSkill: "Guitar Lessons",
    status: "confirmed" as const,
    lastMessage: "See you tomorrow at 3 PM!",
    timestamp: "Yesterday",
    unreadCount: 0
  }
];

const mockUser = {
  name: "Alex Johnson",
  location: "Downtown District",
  rating: 4.8,
  totalSwaps: 24,
  completedSwaps: 18,
  communityImpact: 156,
  badges: ["Early Adopter", "Helpful Neighbor", "Skill Master", "Community Builder"],
  skills: [
    { name: "Excel Tutoring", type: "offer" as const, category: "Technology" },
    { name: "Photography Help", type: "request" as const, category: "Creative" },
    { name: "Garden Design", type: "offer" as const, category: "Home & Garden" }
  ],
  bio: "Passionate about learning and sharing skills with my community. Love connecting with neighbors!",
  email: "alex.johnson@email.com",
  phone: "(555) 123-4567",
  availability: "flexible",
  neighborhoods: ["Downtown District", "Arts Quarter", "University Area"]
};

const mockMySkills = [
  {
    id: "1",
    title: "Excel Tutoring",
    description: "Advanced Excel formulas, pivot tables, and data analysis techniques.",
    duration: "1 hour",
    type: "offer" as const,
    category: "Technology",
    status: "active" as const,
    matches: 5
  },
  {
    id: "2",
    title: "Photography Help",
    description: "Looking to learn portrait photography and lighting techniques.",
    duration: "2 hours",
    type: "request" as const,
    category: "Creative",
    status: "active" as const,
    matches: 2
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("browse");
  const [selectedMatch, setSelectedMatch] = useState<any>(null);
  const [mySkills, setMySkills] = useState(mockMySkills);
  const [user, setUser] = useState(mockUser);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const handleMatch = (skillId: string) => {
    const skill = mockSkills.find(s => s.id === skillId);
    if (skill) {
      // Create a new match and add it to matches
      const newMatch = {
        id: Date.now().toString(),
        user: { name: skill.user.name },
        mySkill: "Your Skill", // This would be determined by matching logic
        theirSkill: skill.skill,
        status: "matched" as const,
        lastMessage: "New match! Start your conversation.",
        timestamp: "Just now",
        unreadCount: 0
      };
      
      toast.success(`Matched with ${skill.user.name}!`, {
        description: "You can now start chatting and plan your skill swap."
      });
    }
  };

  const handleReject = (skillId: string) => {
    // Handle rejection logic - could store in state to avoid showing again
    console.log(`Rejected skill: ${skillId}`);
  };

  const handleMatchClick = (match: any) => {
    setSelectedMatch(match);
  };

  const handleBackFromChat = () => {
    setSelectedMatch(null);
  };

  const handleConfirmSwap = () => {
    if (selectedMatch) {
      setSelectedMatch({
        ...selectedMatch,
        status: "confirmed"
      });
      toast.success("Swap confirmed!", {
        description: "Both parties have agreed to the skill exchange."
      });
    }
  };

  const handleAddSkill = (skill: any) => {
    const newSkill = {
      ...skill,
      id: Date.now().toString(),
      matches: 0
    };
    setMySkills([...mySkills, newSkill]);
    toast.success("Skill added successfully!");
  };

  const handleEditSkill = (id: string, updates: any) => {
    setMySkills(skills => 
      skills.map(skill => 
        skill.id === id ? { ...skill, ...updates } : skill
      )
    );
    toast.success("Skill updated!");
  };

  const handleDeleteSkill = (id: string) => {
    setMySkills(skills => skills.filter(skill => skill.id !== id));
    toast.success("Skill deleted!");
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
  };

  const handleSaveProfile = (updatedUser: Partial<typeof user>) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
    setIsEditingProfile(false);
  };

  const handleBackFromEdit = () => {
    setIsEditingProfile(false);
  };

  if (selectedMatch) {
    return (
      <div className="min-h-screen bg-background">
        <ChatInterface
          match={selectedMatch}
          onBack={handleBackFromChat}
          onConfirmSwap={handleConfirmSwap}
        />
      </div>
    );
  }

  if (isEditingProfile) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: 'var(--color-pink-bg)' }}>
        <div className="max-w-md mx-auto min-h-screen" style={{ backgroundColor: 'var(--color-pink-bg)' }}>
          {/* Header */}
          <div className="bg-white border-b border-border p-4 sticky top-0 z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="Bartrr Logo" 
                className="w-8 h-8"
              />
              <h1 
                className="text-2xl font-bold tracking-tight"
                style={{ 
                  color: 'var(--color-lavender)',
                  fontFamily: '"Comfortaa", "Inter", sans-serif'
                }}
              >
                Bartrr
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-muted-foreground" />
              <User className="w-6 h-6 text-muted-foreground" />
            </div>
          </div>

          {/* Edit Profile Content */}
          <div className="p-4">
            <EditProfileView
              user={user}
              onSave={handleSaveProfile}
              onBack={handleBackFromEdit}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-pink-bg)' }}>
      <div className="max-w-md mx-auto min-h-screen" style={{ backgroundColor: 'var(--color-pink-bg)' }}>
        {/* Header */}
        <div className="bg-white border-b border-border p-4 sticky top-0 z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logoImage} 
              alt="Bartrr Logo" 
              className="w-8 h-8"
            />
            <h1 
              className="text-2xl font-bold tracking-tight"
              style={{ 
                color: 'var(--color-lavender)',
                fontFamily: '"Comfortaa", "Inter", sans-serif'
              }}
            >
              Bartrr
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-muted-foreground" />
            <User className="w-6 h-6 text-muted-foreground" />
          </div>
        </div>

        {/* Main Content Header */}
        {activeTab === "browse" && (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Discover Skills Nearby</h2>
            <p className="text-muted-foreground mb-4">Swipe to connect or pass on potential skill matches</p>
            <div className="max-w-xs mx-auto">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: 'var(--color-purple-progress)',
                    width: '75%'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "my-skills" && (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">My Skills & Offers</h2>
            <p className="text-muted-foreground mb-4">Manage what you can teach and what you'd like to learn</p>
            <div className="max-w-xs mx-auto">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: 'var(--color-purple-progress)',
                    width: '60%'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "matches" && (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Matches</h2>
            <p className="text-muted-foreground mb-4">Connect with neighbors and plan your skill exchanges</p>
            <div className="max-w-xs mx-auto">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: 'var(--color-purple-progress)',
                    width: '45%'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Profile</h2>
            <p className="text-muted-foreground mb-4">Track your community impact and manage your reputation</p>
            <div className="max-w-xs mx-auto">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: 'var(--color-purple-progress)',
                    width: '85%'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          {activeTab === "browse" && (
            <BrowseView skills={mockSkills} onMatch={handleMatch} onReject={handleReject} />
          )}
          {activeTab === "my-skills" && (
            <MySkillsView
              skills={mySkills}
              onAddSkill={handleAddSkill}
              onEditSkill={handleEditSkill}
              onDeleteSkill={handleDeleteSkill}
            />
          )}
          {activeTab === "matches" && (
            <MatchesView matches={mockMatches} onMatchClick={handleMatchClick} />
          )}
          {activeTab === "profile" && (
            <ProfileView user={user} onEditProfile={handleEditProfile} />
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}