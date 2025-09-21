import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Send, ArrowLeft, CheckCircle } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "me" | "other";
  timestamp: string;
}

interface ChatInterfaceProps {
  match: {
    id: string;
    user: {
      name: string;
      avatar?: string;
    };
    mySkill: string;
    theirSkill: string;
    status: "matched" | "confirmed" | "completed";
  };
  onBack: () => void;
  onConfirmSwap: () => void;
}

export function ChatInterface({ match, onBack, onConfirmSwap }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hi! I saw your Excel tutoring offer. I'm interested!", sender: "other", timestamp: "2:30 PM" },
    { id: "2", text: "Great! I'd love to learn bike repair from you. When works for you?", sender: "me", timestamp: "2:32 PM" },
    { id: "3", text: "How about this Saturday at 10 AM? I have a bike shop setup in my garage.", sender: "other", timestamp: "2:35 PM" },
    { id: "4", text: "Perfect! And we can do the Excel session right after if that works?", sender: "me", timestamp: "2:36 PM" },
    { id: "5", text: "Sounds like a plan! Let's confirm the swap.", sender: "other", timestamp: "2:38 PM" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        text: newMessage,
        sender: "me",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, message]);
      setNewMessage("");
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Avatar className="w-8 h-8">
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
          <div className="flex-1">
            <p className="font-medium">{match.user.name}</p>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-muted-foreground">Your {match.mySkill}</span>
              <span className="text-muted-foreground">⇄</span>
              <span className="text-muted-foreground">Their {match.theirSkill}</span>
            </div>
          </div>
          <span 
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{ 
              backgroundColor: match.status === "confirmed" ? 'var(--color-skill-green)' : match.status === "completed" ? 'var(--color-skill-blue)' : 'var(--color-purple-light)', 
              color: match.status === "confirmed" ? 'var(--color-skill-green-text)' : match.status === "completed" ? 'var(--color-skill-blue-text)' : '#6b46c1' 
            }}
          >
            {match.status}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[70%] rounded-lg p-3 ${
              message.sender === "me" 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted"
            }`}>
              <p className="text-sm">{message.text}</p>
              <p className={`text-xs mt-1 ${
                message.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
              }`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Confirm Swap Button */}
      {match.status === "matched" && (
        <div className="p-4 border-t border-border">
          <Button onClick={onConfirmSwap} className="w-full bg-purple-600 hover:bg-purple-700">
            <CheckCircle className="w-4 h-4 mr-2" />
            Confirm Swap
          </Button>
        </div>
      )}

      {/* Message Input */}
      <div className="p-4 border-t border-border">
        <div className="flex space-x-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1"
          />
          <Button onClick={sendMessage} size="sm">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}