import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { ArrowLeft, Camera, X, Plus } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface User {
  name: string;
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
  bio?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  availability?: string;
  neighborhoods?: string[];
}

interface EditProfileViewProps {
  user: User;
  onSave: (updatedUser: Partial<User>) => void;
  onBack: () => void;
}

export function EditProfileView({ user, onSave, onBack }: EditProfileViewProps) {
  const [formData, setFormData] = useState({
    name: user.name,
    bio: user.bio || "",
    location: user.location,
    email: user.email || "",
    phone: user.phone || "",
    availability: user.availability || "flexible",
    neighborhoods: user.neighborhoods || []
  });

  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [newNeighborhood, setNewNeighborhood] = useState("");

  const availabilityOptions = [
    { value: "flexible", label: "Flexible - Anytime" },
    { value: "weekdays", label: "Weekdays Only" },
    { value: "weekends", label: "Weekends Only" },
    { value: "evenings", label: "Evenings Only" },
    { value: "mornings", label: "Mornings Only" }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setProfileImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleAddNeighborhood = () => {
    if (newNeighborhood.trim() && !formData.neighborhoods.includes(newNeighborhood.trim())) {
      setFormData(prev => ({
        ...prev,
        neighborhoods: [...prev.neighborhoods, newNeighborhood.trim()]
      }));
      setNewNeighborhood("");
    }
  };

  const handleRemoveNeighborhood = (neighborhood: string) => {
    setFormData(prev => ({
      ...prev,
      neighborhoods: prev.neighborhoods.filter(n => n !== neighborhood)
    }));
  };

  const handleSave = () => {
    const updatedData: Partial<User> = {
      ...formData,
      ...(profileImage && { avatar: previewUrl || undefined })
    };

    onSave(updatedData);
    toast.success("Profile updated successfully!", {
      description: "Your changes have been saved."
    });
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 -m-4 mb-6">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-xl font-semibold">Edit Profile</h1>
      </div>

      {/* Profile Picture */}
      <Card className="p-6">
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <Avatar className="w-24 h-24 mx-auto">
              <AvatarImage 
                src={previewUrl || user.avatar} 
                alt={user.name} 
              />
              <AvatarFallback 
                className="text-2xl font-medium"
                style={{ 
                  backgroundColor: 'var(--color-pastel-purple)', 
                  color: 'var(--color-pastel-purple-text)' 
                }}
              >
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <input
              type="file"
              id="profile-image"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <label
              htmlFor="profile-image"
              className="absolute bottom-0 right-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-700 transition-colors"
            >
              <Camera className="w-4 h-4 text-white" />
            </label>
          </div>
          <p className="text-sm text-muted-foreground">
            Click the camera icon to change your profile picture
          </p>
        </div>
      </Card>

      {/* Basic Information */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Basic Information</h2>
        
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            value={formData.bio}
            onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
            placeholder="Tell your neighbors about yourself..."
            rows={3}
          />
        </div>

        <div>
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Enter your neighborhood or area"
          />
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Contact Information</h2>
        
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="(555) 123-4567"
          />
        </div>
      </Card>

      {/* Availability */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Availability</h2>
        
        <div>
          <Label htmlFor="availability">When are you usually available?</Label>
          <Select 
            value={formData.availability} 
            onValueChange={(value) => setFormData(prev => ({ ...prev, availability: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your availability" />
            </SelectTrigger>
            <SelectContent>
              {availabilityOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Service Areas */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Service Areas</h2>
        <p className="text-sm text-muted-foreground">
          Add neighborhoods where you're willing to offer or receive services
        </p>
        
        <div className="flex gap-2">
          <Input
            value={newNeighborhood}
            onChange={(e) => setNewNeighborhood(e.target.value)}
            placeholder="Enter neighborhood name"
            onKeyPress={(e) => e.key === 'Enter' && handleAddNeighborhood()}
          />
          <Button onClick={handleAddNeighborhood} size="sm">
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {formData.neighborhoods.map((neighborhood) => (
            <Badge key={neighborhood} variant="secondary" className="pr-1">
              {neighborhood}
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-4 w-4 p-0 hover:bg-transparent"
                onClick={() => handleRemoveNeighborhood(neighborhood)}
              >
                <X className="w-3 h-3" />
              </Button>
            </Badge>
          ))}
        </div>
      </Card>

      {/* Badges & Achievements */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Your Badges</h2>
        <p className="text-sm text-muted-foreground">
          Badges are earned through community participation and cannot be edited
        </p>
        
        <div className="flex flex-wrap gap-2">
          {user.badges.map((badge) => (
            <Badge 
              key={badge} 
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
            >
              {badge}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Stats */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Community Stats</h2>
        <p className="text-sm text-muted-foreground">
          These stats are automatically updated based on your activity
        </p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="font-semibold text-lg">{user.rating}</div>
            <div className="text-xs text-muted-foreground">Rating</div>
          </div>
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="font-semibold text-lg">{user.totalSwaps}</div>
            <div className="text-xs text-muted-foreground">Total Swaps</div>
          </div>
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="font-semibold text-lg">{user.completedSwaps}</div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="font-semibold text-lg">{user.communityImpact}</div>
            <div className="text-xs text-muted-foreground">Impact Points</div>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <div className="sticky bottom-4">
        <Button 
          onClick={handleSave} 
          className="w-full bg-purple-600 hover:bg-purple-700"
          size="lg"
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
}