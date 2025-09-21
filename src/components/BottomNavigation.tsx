import { Search, User, MessageCircle, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'browse', icon: Search, label: 'Browse' },
    { id: 'my-skills', icon: Plus, label: 'My Skills' },
    { id: 'matches', icon: MessageCircle, label: 'Matches' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach((circle, index) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`
        });

        const label = pill.querySelector('.pill-label');
        const icon = pill.querySelector('.pill-icon');
        const hoverLabel = pill.querySelector('.pill-label-hover');
        const hoverIcon = pill.querySelector('.pill-icon-hover');

        if (label) gsap.set(label, { y: 0 });
        if (icon) gsap.set(icon, { y: 0 });
        if (hoverLabel) gsap.set(hoverLabel, { y: h + 12, opacity: 0 });
        if (hoverIcon) gsap.set(hoverIcon, { y: h + 12, opacity: 0 });

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 0.4, ease: "power3.easeOut", overwrite: 'auto' }, 0);

        if (label && hoverLabel) {
          tl.to(label, { y: -(h + 8), duration: 0.4, ease: "power3.easeOut", overwrite: 'auto' }, 0);
          tl.to(hoverLabel, { y: 0, opacity: 1, duration: 0.4, ease: "power3.easeOut", overwrite: 'auto' }, 0);
        }

        if (icon && hoverIcon) {
          tl.to(icon, { y: -(h + 8), duration: 0.4, ease: "power3.easeOut", overwrite: 'auto' }, 0);
          tl.to(hoverIcon, { y: 0, opacity: 1, duration: 0.4, ease: "power3.easeOut", overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();

    const onResize = () => layout();
    window.addEventListener('resize', onResize);

    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Reset animations when active tab changes
  useEffect(() => {
    // Kill all active animations and reset to initial state
    activeTweenRefs.current.forEach(tween => tween?.kill());
    tlRefs.current.forEach(tl => {
      if (tl) {
        tl.progress(0); // Reset timeline to start
      }
    });
  }, [activeTab]);

  const handleEnter = (index) => {
    // Don't animate if this tab is currently active
    if (activeTab === tabs[index].id) return;
    
    const tl = tlRefs.current[index];
    if (!tl) return;
    activeTweenRefs.current[index]?.kill();
    activeTweenRefs.current[index] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease: "power3.easeOut",
      overwrite: 'auto'
    });
  };

  const handleLeave = (index) => {
    // Don't animate if this tab is currently active
    if (activeTab === tabs[index].id) return;
    
    const tl = tlRefs.current[index];
    if (!tl) return;
    activeTweenRefs.current[index]?.kill();
    activeTweenRefs.current[index] = tl.tweenTo(0, {
      duration: 0.2,
      ease: "power3.easeOut",
      overwrite: 'auto'
    });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="bg-muted rounded-full p-1 flex items-center justify-between">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex-1 flex flex-col items-center py-2 px-3 rounded-full transition-all duration-300 relative overflow-hidden ${
                  isActive 
                    ? 'bg-white shadow-sm' 
                    : ''
                }`}
                style={isActive ? { 
                  color: 'var(--color-purple-progress)',
                  backgroundColor: 'white'
                } : {
                  color: 'var(--color-muted-foreground)'
                }}
                onMouseEnter={() => handleEnter(index)}
                onMouseLeave={() => handleLeave(index)}
              >
                {/* Hover circle effect */}
                <span
                  className="absolute left-1/2 bottom-0 rounded-full pointer-events-none"
                  style={{
                    backgroundColor: 'var(--color-purple-progress)',
                    zIndex: 1,
                    opacity: isActive ? 0 : 1,
                    pointerEvents: 'none'
                  }}
                  ref={el => {
                    circleRefs.current[index] = el;
                  }}
                />

                {/* Icon stack */}
                <div className="relative z-10">
                  <Icon 
                    className="pill-icon w-5 h-5 relative z-10" 
                  />
                  <Icon 
                    className="pill-icon-hover w-5 h-5 absolute left-0 top-0 z-10" 
                    style={{ 
                      color: 'white',
                      opacity: isActive ? 0 : 1,
                      pointerEvents: 'none'
                    }}
                  />
                </div>

                {/* Label stack */}
                <div className="relative z-10">
                  <span className="pill-label text-xs mt-1 font-medium relative z-10">
                    {tab.label}
                  </span>
                  <span 
                    className="pill-label-hover text-xs mt-1 font-medium absolute left-0 top-0 z-10"
                    style={{ 
                      color: 'white',
                      opacity: isActive ? 0 : 1,
                      pointerEvents: 'none'
                    }}
                  >
                    {tab.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}