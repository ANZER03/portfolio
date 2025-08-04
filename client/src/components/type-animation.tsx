import { useEffect, useState, useRef } from 'react';

interface TypeAnimationProps {
  text: string;
  typingSpeed?: number;
  eraseSpeed?: number;
  eraseDelay?: number;
  typeDelay?: number;
  repeat?: boolean;
  className?: string;
}

const TypeAnimation: React.FC<TypeAnimationProps> = ({
  text,
  typingSpeed = 100,
  eraseSpeed = 50,
  eraseDelay = 2000,
  typeDelay = 500,
  repeat = true,
  className
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Type text
    if (isTyping && !isPaused) {
      if (currentIndex < text.length) {
        timerRef.current = setTimeout(() => {
          setDisplayText(prev => prev + text[currentIndex]);
          setCurrentIndex(prev => prev + 1);
        }, typingSpeed);
      } else {
        // Done typing, wait before erasing
        setIsPaused(true);
        timerRef.current = setTimeout(() => {
          if (repeat) {
            setIsTyping(false);
          }
          setIsPaused(false);
        }, eraseDelay);
      }
    }
    
    // Erase text
    if (!isTyping && !isPaused) {
      if (displayText.length > 0) {
        timerRef.current = setTimeout(() => {
          setDisplayText(prev => prev.slice(0, -1));
        }, eraseSpeed);
      } else {
        // Done erasing, wait before typing again
        setIsPaused(true);
        timerRef.current = setTimeout(() => {
          setCurrentIndex(0);
          setIsTyping(true);
          setIsPaused(false);
        }, typeDelay);
      }
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentIndex, displayText, eraseDelay, eraseSpeed, isPaused, isTyping, repeat, text, typeDelay, typingSpeed]);

  return (
    <span className={`inline-block overflow-hidden border-r-2 border-primary ${className || ''}`}>
      {displayText}
    </span>
  );
};

export default TypeAnimation;
