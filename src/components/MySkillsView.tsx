import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { MySkillModal } from "./MySkillModal";
import { Plus, Edit, Trash2, Clock, Camera, X } from "lucide-react";

interface MySkill {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: "offer" | "request";
  category: string;
  status: "active" | "paused";
  matches: number;
}

interface MySkillsViewProps {
  skills: MySkill[];
  onAddSkill: (skill: Omit<MySkill, 'id' | 'matches'>) => void;
  onEditSkill: (id: string, skill: Partial<MySkill>) => void;
  onDeleteSkill: (id: string) => void;
}

export function MySkillsView({ skills, onAddSkill, onEditSkill, onDeleteSkill }: MySkillsViewProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<MySkill | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSkill, setNewSkill] = useState({
    title: "",
    description: "",
    duration: "",
    type: "offer" as "offer" | "request",
    category: "",
    status: "active" as "active" | "paused"
  });
  const [skillImages, setSkillImages] = useState<File[]>([]);

  const categories = ["Technology", "Creative", "Fitness", "Education", "Home & Garden", "Business"];
  const durations = ["30 min", "1 hour", "2 hours", "Half day", "Full day"];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileArray = Array.from(files);
      setSkillImages(prev => [...prev, ...fileArray].slice(0, 6)); // Limit to 6 images
    }
  };

  const removeImage = (index: number) => {
    setSkillImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddSkill = () => {
    if (newSkill.title && newSkill.description && newSkill.duration && newSkill.category) {
      onAddSkill(newSkill);
      setNewSkill({
        title: "",
        description: "",
        duration: "",
        type: "offer",
        category: "",
        status: "active"
      });
      setSkillImages([]);
      setIsAddDialogOpen(false);
    }
  };

  const handleSkillClick = (skill: MySkill) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSkill(null);
  };

  const handleModalEdit = () => {
    // Implement edit functionality
    closeModal();
  };

  const handleModalDelete = () => {
    if (selectedSkill) {
      onDeleteSkill(selectedSkill.id);
      closeModal();
    }
  };

  const handleModalToggleStatus = () => {
    if (selectedSkill) {
      onEditSkill(selectedSkill.id, { 
        status: selectedSkill.status === "active" ? "paused" : "active" 
      });
      setSelectedSkill({
        ...selectedSkill,
        status: selectedSkill.status === "active" ? "paused" : "active"
      });
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium">My Skills</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Skill
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Skill</DialogTitle>
              <DialogDescription>
                Add a skill you can offer or something you'd like to learn from your neighbors.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Skill Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Excel Tutoring, Bike Repair"
                  value={newSkill.title}
                  onChange={(e) => setNewSkill({ ...newSkill, title: e.target.value })}
                />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what you can offer or what you're looking for..."
                  value={newSkill.description}
                  onChange={(e) => setNewSkill({ ...newSkill, description: e.target.value })}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type</Label>
                  <Select value={newSkill.type} onValueChange={(value: "offer" | "request") => setNewSkill({ ...newSkill, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="offer">Offering</SelectItem>
                      <SelectItem value="request">Seeking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Select value={newSkill.duration} onValueChange={(value) => setNewSkill({ ...newSkill, duration: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {durations.map(duration => (
                        <SelectItem key={duration} value={duration}>{duration}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={newSkill.category} onValueChange={(value) => setNewSkill({ ...newSkill, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Image Upload Section */}
              <div>
                <Label htmlFor="images">Images (Optional)</Label>
                <div className="mt-2">
                  <input
                    type="file"
                    id="images"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="images"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <Camera className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500">
                      Click to upload images
                    </span>
                    <span className="text-xs text-gray-400 mt-1">
                      PNG, JPG up to 10MB each (max 6 images)
                    </span>
                  </label>
                </div>

                {/* Image Preview */}
                {skillImages.length > 0 && (
                  <div className="mt-4">
                    <div className="grid grid-cols-3 gap-2">
                      {skillImages.map((file, index) => (
                        <div key={index} className="relative">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-20 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <Button onClick={handleAddSkill} className="w-full bg-purple-600 hover:bg-purple-700">
                Add Skill
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Skills List */}
      <div className="space-y-3">
        {skills.length === 0 ? (
          <Card className="p-8 text-center">
            <Plus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2">No skills added yet</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Add your first skill to start connecting with your neighbors!
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)} size="sm" className="bg-purple-600 hover:bg-purple-700">
              Add Your First Skill
            </Button>
          </Card>
        ) : (
          skills.map((skill) => (
            <Card 
              key={skill.id} 
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleSkillClick(skill)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-medium">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{skill.description}</p>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle edit
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSkill(skill.id);
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: skill.type === "offer" ? 'var(--color-skill-green)' : 'var(--color-skill-blue)', 
                      color: skill.type === "offer" ? 'var(--color-skill-green-text)' : 'var(--color-skill-blue-text)' 
                    }}
                  >
                    {skill.type === "offer" ? "Offering" : "Seeking"}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {skill.category}
                  </Badge>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{skill.duration}</span>
                  </div>
                </div>
                
                <div className="text-sm text-muted-foreground">
                  {skill.matches} matches
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex items-center justify-between">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: skill.status === "active" ? 'var(--color-pastel-purple)' : 'var(--color-skill-blue)', 
                      color: skill.status === "active" ? 'var(--color-pastel-purple-text)' : 'var(--color-skill-blue-text)' 
                    }}
                  >
                    {skill.status}
                  </span>
                  <Button 
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditSkill(skill.id, { 
                        status: skill.status === "active" ? "paused" : "active" 
                      });
                    }}
                  >
                    {skill.status === "active" ? "Pause" : "Activate"}
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <MySkillModal
          isOpen={isModalOpen}
          onClose={closeModal}
          skill={selectedSkill}
          onEdit={handleModalEdit}
          onDelete={handleModalDelete}
          onToggleStatus={handleModalToggleStatus}
        />
      )}
    </div>
  );
}