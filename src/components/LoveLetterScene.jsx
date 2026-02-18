import { useEffect, useRef, useMemo, useState } from 'react';
import './LoveLetterScene.css';

// Split into sentences for typewriter effect
const SENTENCES = [
  "Hey babyyyy mhieema,",
  "I just want you to know something...",
  "I hope you feel it all the way in your heart.",
  "You are literally the most important person in my life.",
  "Every little thing you do, every smile, every laugh...",
  "Every 'kulit' moment, it sticks with me.",
  "I can't stop thinking about you.",
  "Even when we're not together, I feel you.",
  "I feel your energy. I feel your warmth.",
  "My heart wants to be with you all the time.",
  "I catch myself smiling at random things...",
  "Just because they remind me of you.",
  "Remember how we played Roblox together for hours?",
  "I'm still addicted to it... not because of the game...",
  "But because I was with you.",
  "Those little moments mean the world to me.",
  "I love how you're soft, but at the same time, so funny.",
  "How you can act a little shy one moment...",
  "Then tease me the next.",
  "I know your heart is big, warm, and full of love.",
  "I love the way you make me feel like I'm the luckiest person alive.",
  "You have no idea how much your smile affects me.",
  "How your laugh makes my chest feel... weird in the best way.",
  "How your 'kulit' drives me crazy...",
  "And yet I don't want it any other way.",
  "You're like my own little universe wrapped in a human body.",
  "Soft, funny, shy, bold, flirty, sweet...",
  "And I love every single side of you.",
  "I love you for the small things too.",
  "The way you text me first sometimes...",
  "The way you laugh at my dumb jokes...",
  "The way your heart opens up when you trust me.",
  "I notice all of it.",
  "And it makes me fall harder every single day.",
  "I want to be the one who makes you feel safe.",
  "Who makes you laugh when you feel down.",
  "Who makes your heart feel warm when the world feels cold.",
  "I want to be the reason you smile for no reason at all.",
  "Sometimes I get scared.",
  "Scared of not being enough...",
  "Scared of the world taking you away.",
  "But then I remember... you chose me.",
  "You love me.",
  "And that thought alone makes everything okay.",
  "I promise to never take that for granted.",
  "You've made my life brighter, softer, and happier.",
  "You make me want to be better.",
  "You make me want to love harder.",
  "You make me want forever.",
  "My heart is yours.",
  "My love for you is endless.",
  "You are my sunshine, my sunflower, my favorite everything.",
  "I love you.",
  "I love you in ways I can't fully describe.",
  "I love you for everything you are...",
  "For everything you'll become.",
  "And I'll keep loving you like this... every day... forever.",
  "No games, no pretending.",
  "Just me. Loving you.",
  "Madly. Infinitely. Unconditionally.",
  "Forever yours..."
];

function LoveLetterScene() {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  const [musicStarted, setMusicStarted] = useState(false);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Generate stars
  const stars = useMemo(() => {
    const starArray = [];
    for (let i = 0; i < 200; i++) {
      starArray.push({
        x: Math.random() * 1200,
        y: Math.random() * 800,
        size: Math.random() * 2.5 + 0.5,
        twinkleSpeed: Math.random() * 3 + 1,
        twinkleOffset: Math.random() * Math.PI * 2
      });
    }
    return starArray;
  }, []);

  // Generate shooting stars
  const shootingStars = useMemo(() => {
    const shooters = [];
    for (let i = 0; i < 8; i++) {
      shooters.push({
        startX: Math.random() * 600 + 100,
        startY: Math.random() * 200 + 50,
        speed: Math.random() * 300 + 150,
        length: Math.random() * 80 + 40,
        delay: Math.random() * 15,
        duration: Math.random() * 1.5 + 0.8
      });
    }
    return shooters;
  }, []);

  // Start music on click
  const handleStartMusic = () => {
    if (audioRef.current && !musicStarted) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
      setMusicStarted(true);
    }
  };

  // Auto-play music when component mounts (user already clicked "Let's Go")
  useEffect(() => {
    // Small delay to ensure audio element is ready
    const timer = setTimeout(() => {
      if (audioRef.current && !musicStarted) {
        audioRef.current.volume = 0.5;
        audioRef.current.play().then(() => {
          setMusicStarted(true);
        }).catch(() => {
          // If autoplay fails, user will need to click
        });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (currentSentenceIndex >= SENTENCES.length) {
      // Loop back to start
      setTimeout(() => {
        setCurrentSentenceIndex(0);
        setDisplayedText('');
        setIsTyping(true);
      }, 2000);
      return;
    }

    const currentSentence = SENTENCES[currentSentenceIndex];
    
    if (isTyping) {
      // Typing phase
      if (displayedText.length < currentSentence.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentSentence.slice(0, displayedText.length + 1));
        }, 50); // Typing speed
        return () => clearTimeout(timeout);
      } else {
        // Done typing, wait then clear
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000); // Wait 2 seconds before clearing
        return () => clearTimeout(timeout);
      }
    } else {
      // Clearing phase - move to next sentence
      const timeout = setTimeout(() => {
        setDisplayedText('');
        setCurrentSentenceIndex(prev => prev + 1);
        setIsTyping(true);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [currentSentenceIndex, displayedText, isTyping]);

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    const animate = () => {
      timeRef.current += 0.016;
      const time = timeRef.current;

      // Night sky gradient
      const skyGradient = ctx.createLinearGradient(0, 0, 0, height);
      skyGradient.addColorStop(0, '#0a1628');
      skyGradient.addColorStop(0.4, '#0d2137');
      skyGradient.addColorStop(0.7, '#0f2d4a');
      skyGradient.addColorStop(1, '#1a4a6e');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw twinkling stars
      stars.forEach(star => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5;
        const alpha = 0.3 + twinkle * 0.7;
        const size = star.size * (0.6 + twinkle * 0.4);
        
        // Star glow
        ctx.save();
        ctx.globalAlpha = alpha * 0.3;
        ctx.fillStyle = '#87CEEB';
        ctx.beginPath();
        ctx.arc(star.x, star.y, size * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        
        // Star core
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw shooting stars
      shootingStars.forEach(shooter => {
        const cycleTime = (time + shooter.delay) % (shooter.duration + 10);
        if (cycleTime < shooter.duration) {
          const progress = cycleTime / shooter.duration;
          const x = shooter.startX + progress * shooter.speed;
          const y = shooter.startY + progress * shooter.speed * 0.4;

          ctx.save();
          const gradient = ctx.createLinearGradient(
            x - shooter.length * 0.8, y - shooter.length * 0.32,
            x, y
          );
          gradient.addColorStop(0, 'transparent');
          gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)');
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0.95)');

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - shooter.length * 0.8, y - shooter.length * 0.32);
          ctx.lineTo(x, y);
          ctx.stroke();

          // Bright head
          ctx.fillStyle = '#fff';
          ctx.shadowColor = '#fff';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      // Draw sunflower - BIGGER and more visible
      const flowerX = width / 2;
      const flowerY = height - 50;
      const sway = Math.sin(time * 1.5) * 12;
      const headSway = Math.sin(time * 2) * 5;
      const flowerScale = 1.8; // Make flower bigger

      // Stem
      ctx.strokeStyle = '#228B22';
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(flowerX, flowerY + 100);
      ctx.quadraticCurveTo(flowerX + sway, flowerY + 50, flowerX + sway * 0.5, flowerY - 150);
      ctx.stroke();

      // Leaves
      const drawLeaf = (baseY, side, leafSway) => {
        ctx.save();
        ctx.translate(flowerX + sway * (baseY / 100), flowerY + 100 - baseY);
        ctx.rotate((side * 0.5 + leafSway * 0.1) * side);
        
        ctx.fillStyle = '#32CD32';
        ctx.beginPath();
        ctx.ellipse(side * 35, 0, 45, 18, side * 0.3, 0, Math.PI * 2);
        ctx.fill();
        
        // Leaf detail
        ctx.strokeStyle = '#228B22';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(side * 55, 0);
        ctx.stroke();
        ctx.restore();
      };

      drawLeaf(60, 1, Math.sin(time * 2));
      drawLeaf(110, -1, Math.sin(time * 2 + 1));

      // Sunflower head position
      const headX = flowerX + sway * 0.5 + headSway;
      const headY = flowerY - 160;

      // Petals - BIGGER
      const petalCount = 20;
      for (let i = 0; i < petalCount; i++) {
        const angle = (i / petalCount) * Math.PI * 2 + time * 0.1;
        const petalSway = Math.sin(time * 3 + i * 0.5) * 3;
        
        ctx.save();
        ctx.translate(headX, headY);
        ctx.rotate(angle);
        
        // Petal gradient
        const petalGrad = ctx.createLinearGradient(0, 0, 0, 80);
        petalGrad.addColorStop(0, '#FFD700');
        petalGrad.addColorStop(0.5, '#FFA500');
        petalGrad.addColorStop(1, '#FF8C00');
        
        ctx.fillStyle = petalGrad;
        ctx.beginPath();
        ctx.ellipse(0, 55 + petalSway, 18, 45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Inner petals - BIGGER
      for (let i = 0; i < petalCount; i++) {
        const angle = (i / petalCount) * Math.PI * 2 + Math.PI / petalCount + time * 0.1;
        
        ctx.save();
        ctx.translate(headX, headY);
        ctx.rotate(angle);
        ctx.fillStyle = '#FFB347';
        ctx.beginPath();
        ctx.ellipse(0, 40, 12, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Center of sunflower - BIGGER
      const centerGrad = ctx.createRadialGradient(headX, headY, 0, headX, headY, 55);
      centerGrad.addColorStop(0, '#8B4513');
      centerGrad.addColorStop(0.5, '#654321');
      centerGrad.addColorStop(1, '#3d2314');
      ctx.fillStyle = centerGrad;
      ctx.beginPath();
      ctx.arc(headX, headY, 55, 0, Math.PI * 2);
      ctx.fill();

      // Seeds pattern in center - BIGGER
      ctx.fillStyle = '#2d1810';
      for (let i = 0; i < 80; i++) {
        const seedAngle = (i / 80) * Math.PI * 2 * 3;
        const seedDist = (i / 80) * 45;
        const sx = headX + Math.cos(seedAngle) * seedDist;
        const sy = headY + Math.sin(seedAngle) * seedDist;
        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [stars, shootingStars]);

  return (
    <div className="love-letter-scene" onClick={handleStartMusic}>
      {/* Background canvas */}
      <canvas 
        ref={canvasRef} 
        width={1200} 
        height={800} 
        className="background-canvas"
      />

      {/* Audio */}
      <audio ref={audioRef} loop>
        <source src="/song.mp3" type="audio/mpeg" />
      </audio>

      {/* I Love You title */}
      <h1 className="love-title">I Love You!</h1>

      {/* Typewriter text */}
      <div className="typewriter-container">
        <p className="typewriter-text">
          {displayedText}
          <span className="cursor">|</span>
        </p>
      </div>

      {/* Click to play prompt */}
      {!musicStarted && (
        <div className="music-prompt">
          Click anywhere to play music
        </div>
      )}
    </div>
  );
}

export default LoveLetterScene;
