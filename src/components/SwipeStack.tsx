import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { X, Heart } from 'lucide-react';

interface SwipeStackProps {
  children: React.ReactNode;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onTap?: () => void;
  sensitivity?: number;
}

function CardSwipe({ children, onSwipeLeft, onSwipeRight, onTap, sensitivity = 150 }: SwipeStackProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 300], [-30, 30]);

  // Transform for color overlay based on swipe direction
  const leftOverlayOpacity = useTransform(x, [-300, -50, 0], [0.8, 0.3, 0]);
  const rightOverlayOpacity = useTransform(x, [0, 50, 300], [0, 0.3, 0.8]);

  function handleDragEnd(event: any, info: PanInfo) {
    const offset = info.offset.x;
    
    if (offset < -sensitivity) {
      onSwipeLeft();
    } else if (offset > sensitivity) {
      onSwipeRight();
    } else {
      x.set(0);
    }
  }

  return (
    <div className="relative select-none">
      <motion.div
        style={{ 
          x, 
          rotate,
          cursor: 'grab'
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        whileDrag={{ 
          cursor: 'grabbing'
        }}
        onDragEnd={handleDragEnd}
        onTap={onTap}
        className="relative"
      >
        {children}
        
        {/* Left swipe overlay (reject) */}
        <motion.div
          className="absolute inset-0 bg-red-500 rounded-xl flex items-center justify-center pointer-events-none"
          style={{ opacity: leftOverlayOpacity }}
        >
          <div className="text-white flex flex-col items-center">
            <X className="w-12 h-12 mb-2" />
            <span className="font-bold text-lg">PASS</span>
          </div>
        </motion.div>

        {/* Right swipe overlay (accept) */}
        <motion.div
          className="absolute inset-0 bg-green-500 rounded-xl flex items-center justify-center pointer-events-none"
          style={{ opacity: rightOverlayOpacity }}
        >
          <div className="text-white flex flex-col items-center">
            <Heart className="w-12 h-12 mb-2 fill-current" />
            <span className="font-bold text-lg">MATCH</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function SwipeStack({
  children,
  onSwipeLeft,
  onSwipeRight,
  onTap,
  sensitivity = 150
}: SwipeStackProps) {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      <CardSwipe
        onSwipeLeft={onSwipeLeft}
        onSwipeRight={onSwipeRight}
        onTap={onTap}
        sensitivity={sensitivity}
      >
        {children}
      </CardSwipe>
    </div>
  );
}