import { useEffect, useRef, useState, useMemo } from 'react';
import './ConcertScene.css';

// Dialogue script for the concert
const DIALOGUE_SCRIPT = [
  { speaker: 'boy', text: "Hey, I'm so glad you're here with me..." },
  { speaker: 'girl', text: "Me too! This is really sweet..." },
  { speaker: 'boy', text: "I found this band... I hope you like them!" },
  { speaker: 'narrator', text: "The music starts playing..." },
  { speaker: 'girl', text: "Wow, this sounds really nice!" },
  { speaker: 'boy', text: "I picked this song just for you..." },
  { speaker: 'narrator', text: "You both enjoy the music together..." },
];

const FINAL_DIALOGUE = [
  { speaker: 'narrator', text: "As the song reaches its final chorus..." },
  { speaker: 'boy', text: "mhieema... there's something I want to ask you..." },
  { speaker: 'boy', text: "Will you be my Valentine?" },
];

function ConcertScene({ onComplete }) {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [currentDialogue, setCurrentDialogue] = useState(DIALOGUE_SCRIPT[0]);
  const [showDialogue, setShowDialogue] = useState(true);
  const [phase, setPhase] = useState('intro');
  const [musicStarted, setMusicStarted] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  const finaleTriggered = useRef(false);

  // Generate stars once
  const stars = useMemo(() => {
    const starArray = [];
    for (let i = 0; i < 150; i++) {
      starArray.push({
        x: Math.random() * 800,
        y: Math.random() * 200,
        size: Math.random() * 2 + 0.5,
        twinkleSpeed: Math.random() * 3 + 1,
        twinkleOffset: Math.random() * Math.PI * 2
      });
    }
    return starArray;
  }, []);

  // Generate shooting stars
  const shootingStars = useMemo(() => {
    const shooters = [];
    for (let i = 0; i < 5; i++) {
      shooters.push({
        startX: Math.random() * 400 + 100,
        startY: Math.random() * 100,
        speed: Math.random() * 200 + 100,
        length: Math.random() * 50 + 30,
        delay: Math.random() * 10,
        duration: Math.random() * 2 + 1
      });
    }
    return shooters;
  }, []);

  // Main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    const animate = () => {
      timeRef.current += 0.016;
      const time = timeRef.current;
      
      // === STARRY NIGHT SKY ===
      const skyGradient = ctx.createLinearGradient(0, 0, 0, height * 0.5);
      skyGradient.addColorStop(0, '#0a0a2e');
      skyGradient.addColorStop(0.5, '#1a1a4e');
      skyGradient.addColorStop(1, '#2d1f3d');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, width, height * 0.5);
      
      // Draw stars
      stars.forEach(star => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5;
        ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + twinkle * 0.7})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * (0.5 + twinkle * 0.5), 0, Math.PI * 2);
        ctx.fill();
      });
      
      // Draw shooting stars
      shootingStars.forEach(shooter => {
        const cycleTime = (time + shooter.delay) % (shooter.duration + 8);
        if (cycleTime < shooter.duration) {
          const progress = cycleTime / shooter.duration;
          const x = shooter.startX + progress * shooter.speed;
          const y = shooter.startY + progress * shooter.speed * 0.5;
          
          ctx.save();
          const gradient = ctx.createLinearGradient(
            x - shooter.length, y - shooter.length * 0.5,
            x, y
          );
          gradient.addColorStop(0, 'transparent');
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0.9)');
          
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - shooter.length, y - shooter.length * 0.5);
          ctx.lineTo(x, y);
          ctx.stroke();
          
          // Bright head
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      
      // === STAGE LIGHTS FROM TOP ===
      const lightColors = ['#ffaa44', '#ff8833', '#ffcc66'];
      for (let i = 0; i < 3; i++) {
        const lx = width * 0.25 + i * width * 0.25;
        ctx.save();
        ctx.globalAlpha = 0.15 + Math.sin(time * 2 + i) * 0.1;
        const lightGrad = ctx.createRadialGradient(lx, 0, 0, lx, height * 0.6, 200);
        lightGrad.addColorStop(0, lightColors[i]);
        lightGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = lightGrad;
        ctx.beginPath();
        ctx.moveTo(lx - 20, 0);
        ctx.lineTo(lx - 120, height * 0.65);
        ctx.lineTo(lx + 120, height * 0.65);
        ctx.lineTo(lx + 20, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      
      // === WOODEN STAGE ===
      const stageY = height * 0.42;
      const stageGrad = ctx.createLinearGradient(0, stageY, 0, height * 0.68);
      stageGrad.addColorStop(0, '#c4956a');
      stageGrad.addColorStop(0.3, '#a67c52');
      stageGrad.addColorStop(1, '#8b6239');
      ctx.fillStyle = stageGrad;
      ctx.fillRect(0, stageY, width, height * 0.26);
      
      // Wood planks
      ctx.strokeStyle = '#7a5230';
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const plankY = stageY + 10 + i * 15;
        ctx.beginPath();
        ctx.moveTo(0, plankY);
        ctx.lineTo(width, plankY);
        ctx.stroke();
      }
      
      // Stage front edge
      ctx.fillStyle = '#5a4020';
      ctx.fillRect(0, height * 0.66, width, 8);
      
      // === BIG SPEAKERS ===
      const drawSpeaker = (sx, sy) => {
        // Speaker box
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(sx - 35, sy - 80, 70, 120);
        ctx.fillStyle = '#2a2a2a';
        ctx.fillRect(sx - 30, sy - 75, 60, 110);
        
        // Speaker cones
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(sx, sy - 40, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#222';
        ctx.beginPath();
        ctx.arc(sx, sy - 40, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#444';
        ctx.beginPath();
        ctx.arc(sx, sy - 40, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Small speaker
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(sx, sy + 10, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#222';
        ctx.beginPath();
        ctx.arc(sx, sy + 10, 8, 0, Math.PI * 2);
        ctx.fill();
      };
      
      drawSpeaker(50, height * 0.55);
      drawSpeaker(width - 50, height * 0.55);
      
      // === DRUM KIT (Back center) ===
      const drumX = width * 0.5;
      const drumY = height * 0.48;
      const drumBounce = Math.sin(time * 8) * 2;
      
      // Bass drum
      ctx.fillStyle = '#c41e3a';
      ctx.beginPath();
      ctx.ellipse(drumX, drumY + 25, 45, 35, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5f5dc';
      ctx.beginPath();
      ctx.ellipse(drumX, drumY + 25, 35, 27, 0, 0, Math.PI * 2);
      ctx.fill();
      // Skull on drum
      ctx.fillStyle = '#333';
      ctx.beginPath();
      ctx.arc(drumX, drumY + 22, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5f5dc';
      ctx.beginPath();
      ctx.arc(drumX - 5, drumY + 18, 3, 0, Math.PI * 2);
      ctx.arc(drumX + 5, drumY + 18, 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Tom drums
      ctx.fillStyle = '#c41e3a';
      ctx.beginPath();
      ctx.ellipse(drumX - 30, drumY - 5, 18, 12, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(drumX + 30, drumY - 5, 18, 12, 0.3, 0, Math.PI * 2);
      ctx.fill();
      
      // Cymbals
      ctx.fillStyle = '#d4af37';
      ctx.beginPath();
      ctx.ellipse(drumX - 55, drumY - 15, 20, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(drumX + 55, drumY - 15, 20, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Hi-hat
      ctx.beginPath();
      ctx.ellipse(drumX - 70, drumY + 10, 12, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Cymbal stands
      ctx.fillStyle = '#888';
      ctx.fillRect(drumX - 56, drumY - 10, 2, 50);
      ctx.fillRect(drumX + 54, drumY - 10, 2, 50);
      ctx.fillRect(drumX - 71, drumY + 13, 2, 35);
      
      // === DRUMMER ===
      const drmrX = drumX;
      const drmrY = drumY - 30;
      
      // Body (red tank top visible, sitting)
      ctx.fillStyle = '#c41e3a';
      ctx.fillRect(drmrX - 12, drmrY + 5, 24, 20);
      
      // Head
      ctx.fillStyle = '#e8c4a0';
      ctx.beginPath();
      ctx.arc(drmrX, drmrY - 5, 14, 0, Math.PI * 2);
      ctx.fill();
      
      // Long hair and beard
      ctx.fillStyle = '#3d2314';
      ctx.beginPath();
      ctx.arc(drmrX, drmrY - 8, 16, 0, Math.PI, true);
      ctx.fill();
      ctx.fillRect(drmrX - 14, drmrY - 8, 6, 25);
      ctx.fillRect(drmrX + 8, drmrY - 8, 6, 25);
      // Beard
      ctx.beginPath();
      ctx.arc(drmrX, drmrY + 5, 10, 0, Math.PI);
      ctx.fill();
      
      // Eyes
      ctx.fillStyle = '#000';
      ctx.fillRect(drmrX - 5, drmrY - 5, 3, 3);
      ctx.fillRect(drmrX + 2, drmrY - 5, 3, 3);
      
      // Arms with drumsticks
      const stickAngle1 = Math.sin(time * 10) * 0.5;
      const stickAngle2 = Math.sin(time * 10 + Math.PI) * 0.5;
      
      ctx.fillStyle = '#e8c4a0';
      // Left arm
      ctx.save();
      ctx.translate(drmrX - 15, drmrY + 10);
      ctx.rotate(stickAngle1 - 0.8);
      ctx.fillRect(0, 0, 25, 6);
      // Drumstick
      ctx.fillStyle = '#deb887';
      ctx.fillRect(20, 1, 25, 4);
      ctx.restore();
      
      // Right arm
      ctx.save();
      ctx.translate(drmrX + 15, drmrY + 10);
      ctx.rotate(-stickAngle2 + 0.8);
      ctx.fillStyle = '#e8c4a0';
      ctx.fillRect(-25, 0, 25, 6);
      // Drumstick
      ctx.fillStyle = '#deb887';
      ctx.fillRect(-45, 1, 25, 4);
      ctx.restore();
      
      // === BASS GUITARIST (Left) ===
      const bassX = width * 0.18;
      const bassY = height * 0.52;
      const bassBounce = Math.sin(time * 4) * 3;
      
      // Legs (red pants)
      ctx.fillStyle = '#c41e3a';
      ctx.fillRect(bassX - 8, bassY + 25 + bassBounce, 7, 30);
      ctx.fillRect(bassX + 1, bassY + 25 + bassBounce, 7, 30);
      
      // Body (white tank top)
      ctx.fillStyle = '#f5f5dc';
      ctx.fillRect(bassX - 10, bassY - 5 + bassBounce, 20, 32);
      
      // Head
      ctx.fillStyle = '#e8c4a0';
      ctx.beginPath();
      ctx.arc(bassX, bassY - 20 + bassBounce, 14, 0, Math.PI * 2);
      ctx.fill();
      
      // Hair and beard (dark brown, long)
      ctx.fillStyle = '#2d1810';
      ctx.beginPath();
      ctx.arc(bassX, bassY - 23 + bassBounce, 15, Math.PI, 0, true);
      ctx.fill();
      ctx.fillRect(bassX - 14, bassY - 23 + bassBounce, 5, 30);
      ctx.fillRect(bassX + 9, bassY - 23 + bassBounce, 5, 30);
      // Beard
      ctx.beginPath();
      ctx.moveTo(bassX - 8, bassY - 10 + bassBounce);
      ctx.lineTo(bassX, bassY + 5 + bassBounce);
      ctx.lineTo(bassX + 8, bassY - 10 + bassBounce);
      ctx.fill();
      
      // Eyes
      ctx.fillStyle = '#000';
      ctx.fillRect(bassX - 5, bassY - 22 + bassBounce, 3, 3);
      ctx.fillRect(bassX + 2, bassY - 22 + bassBounce, 3, 3);
      
      // Bass guitar
      ctx.fillStyle = '#1a1a1a';
      // Neck
      ctx.save();
      ctx.translate(bassX + 5, bassY + bassBounce);
      ctx.rotate(0.3);
      ctx.fillRect(0, -40, 8, 70);
      // Body
      ctx.fillStyle = '#2d2d2d';
      ctx.beginPath();
      ctx.ellipse(4, 40, 18, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      // Strings
      ctx.strokeStyle = '#ccc';
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(1 + i * 2, -35);
        ctx.lineTo(1 + i * 2, 35);
        ctx.stroke();
      }
      ctx.restore();
      
      // Arms
      ctx.fillStyle = '#e8c4a0';
      ctx.fillRect(bassX - 18, bassY + bassBounce, 10, 6);
      ctx.fillRect(bassX + 8, bassY + 5 + bassBounce, 10, 6);
      
      // === LEAD SINGER WITH GUITAR (Center) ===
      const singX = width * 0.42;
      const singY = height * 0.54;
      const singBounce = Math.sin(time * 5 + 1) * 4;
      
      // Legs
      ctx.fillStyle = '#c41e3a';
      ctx.fillRect(singX - 8, singY + 28 + singBounce, 7, 28);
      ctx.fillRect(singX + 1, singY + 28 + singBounce, 7, 28);
      
      // Body (red shirt)
      ctx.fillStyle = '#c41e3a';
      ctx.fillRect(singX - 12, singY - 5 + singBounce, 24, 35);
      
      // Head
      ctx.fillStyle = '#e8c4a0';
      ctx.beginPath();
      ctx.arc(singX, singY - 20 + singBounce, 14, 0, Math.PI * 2);
      ctx.fill();
      
      // Curly/messy dark hair
      ctx.fillStyle = '#1a1a1a';
      ctx.beginPath();
      ctx.arc(singX, singY - 25 + singBounce, 16, Math.PI, 0, true);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(singX - 10, singY - 28 + singBounce, 6, 0, Math.PI * 2);
      ctx.arc(singX + 10, singY - 28 + singBounce, 6, 0, Math.PI * 2);
      ctx.arc(singX, singY - 32 + singBounce, 5, 0, Math.PI * 2);
      ctx.fill();
      
      // Eyes
      ctx.fillStyle = '#000';
      ctx.fillRect(singX - 5, singY - 20 + singBounce, 3, 3);
      ctx.fillRect(singX + 2, singY - 20 + singBounce, 3, 3);
      
      // Mouth (singing)
      ctx.fillStyle = '#333';
      ctx.beginPath();
      ctx.ellipse(singX, singY - 12 + singBounce, 4, 3 + Math.sin(time * 8) * 2, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Acoustic guitar
      ctx.fillStyle = '#8B4513';
      ctx.save();
      ctx.translate(singX - 5, singY + 5 + singBounce);
      ctx.rotate(-0.2);
      // Neck
      ctx.fillRect(-5, -35, 10, 50);
      // Body
      ctx.fillStyle = '#a0522d';
      ctx.beginPath();
      ctx.ellipse(0, 25, 22, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      // Sound hole
      ctx.fillStyle = '#3d2314';
      ctx.beginPath();
      ctx.arc(0, 20, 8, 0, Math.PI * 2);
      ctx.fill();
      // Strings
      ctx.strokeStyle = '#ddd';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(-3 + i * 1.2, -30);
        ctx.lineTo(-3 + i * 1.2, 40);
        ctx.stroke();
      }
      ctx.restore();
      
      // Arms
      ctx.fillStyle = '#e8c4a0';
      ctx.fillRect(singX - 20, singY + 5 + singBounce, 10, 6);
      ctx.fillRect(singX + 10, singY + 10 + singBounce, 10, 6);
      
      // === MICROPHONE STAND ===
      ctx.fillStyle = '#333';
      ctx.fillRect(singX + 25, singY - 30 + singBounce, 3, 80);
      ctx.fillStyle = '#444';
      ctx.beginPath();
      ctx.arc(singX + 26, singY - 35 + singBounce, 8, 0, Math.PI * 2);
      ctx.fill();
      
      // === GUITARIST (Right, bald with sunglasses) ===
      const guitX = width * 0.75;
      const guitY = height * 0.52;
      const guitBounce = Math.sin(time * 4.5 + 2) * 3;
      
      // Legs
      ctx.fillStyle = '#c41e3a';
      ctx.fillRect(guitX - 8, guitY + 25 + guitBounce, 7, 30);
      ctx.fillRect(guitX + 1, guitY + 25 + guitBounce, 7, 30);
      
      // Body (white tank top)
      ctx.fillStyle = '#f5f5dc';
      ctx.fillRect(guitX - 10, guitY - 5 + guitBounce, 20, 32);
      
      // Head (bald)
      ctx.fillStyle = '#e8c4a0';
      ctx.beginPath();
      ctx.arc(guitX, guitY - 18 + guitBounce, 14, 0, Math.PI * 2);
      ctx.fill();
      
      // Sunglasses
      ctx.fillStyle = '#000';
      ctx.fillRect(guitX - 12, guitY - 22 + guitBounce, 10, 6);
      ctx.fillRect(guitX + 2, guitY - 22 + guitBounce, 10, 6);
      ctx.fillRect(guitX - 2, guitY - 20 + guitBounce, 4, 2);
      
      // Slight goatee
      ctx.fillStyle = '#555';
      ctx.beginPath();
      ctx.arc(guitX, guitY - 8 + guitBounce, 4, 0, Math.PI);
      ctx.fill();
      
      // Electric guitar
      ctx.fillStyle = '#f5f5dc';
      ctx.save();
      ctx.translate(guitX - 10, guitY + guitBounce);
      ctx.rotate(-0.4);
      // Neck
      ctx.fillStyle = '#5d4037';
      ctx.fillRect(0, -45, 8, 65);
      // Body (Stratocaster style)
      ctx.fillStyle = '#f5f5dc';
      ctx.beginPath();
      ctx.moveTo(-5, 20);
      ctx.lineTo(-20, 35);
      ctx.lineTo(-15, 50);
      ctx.lineTo(10, 50);
      ctx.lineTo(25, 35);
      ctx.lineTo(20, 15);
      ctx.lineTo(10, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#333';
      ctx.fillRect(-5, 25, 20, 3);
      ctx.fillRect(-5, 32, 20, 3);
      ctx.fillRect(-5, 39, 20, 3);
      // Strings
      ctx.strokeStyle = '#ccc';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(1 + i * 1, -40);
        ctx.lineTo(1 + i * 1, 45);
        ctx.stroke();
      }
      ctx.restore();
      
      // Arms (strumming animation)
      const strumAngle = Math.sin(time * 12) * 0.3;
      ctx.fillStyle = '#e8c4a0';
      ctx.save();
      ctx.translate(guitX + 10, guitY + 5 + guitBounce);
      ctx.rotate(strumAngle);
      ctx.fillRect(0, 0, 15, 6);
      ctx.restore();
      ctx.fillRect(guitX - 18, guitY + guitBounce, 10, 6);
      
      // === AUDIENCE AREA ===
      ctx.fillStyle = '#1a1020';
      ctx.fillRect(0, height * 0.68, width, height * 0.32);
      
      // Audience silhouettes with raised hands
      for (let i = 0; i < 20; i++) {
        const ax = (width / 20) * i + 15 + Math.sin(time * 3 + i) * 5;
        const ay = height * 0.78 + (i % 3) * 12;
        const handUp = Math.sin(time * 4 + i * 0.5) > 0;
        
        ctx.fillStyle = '#2a1a2a';
        // Head
        ctx.beginPath();
        ctx.arc(ax, ay, 10, 0, Math.PI * 2);
        ctx.fill();
        // Body
        ctx.fillRect(ax - 7, ay + 8, 14, 25);
        
        // Raised hands
        if (handUp) {
          ctx.fillRect(ax - 12, ay - 15, 5, 20);
          ctx.fillRect(ax + 7, ay - 18, 5, 23);
        } else {
          ctx.fillRect(ax - 10, ay - 5, 5, 15);
          ctx.fillRect(ax + 5, ay - 8, 5, 18);
        }
      }
      
      // === MAIN COUPLE (In front, larger) ===
      const coupleY = height * 0.85;
      const boyX = width * 0.4;
      const girlX = width * 0.6;
      
      // Glow around couple
      ctx.save();
      ctx.globalAlpha = 0.25;
      const coupleGlow = ctx.createRadialGradient(width * 0.5, coupleY - 10, 0, width * 0.5, coupleY - 10, 100);
      coupleGlow.addColorStop(0, '#ff69b4');
      coupleGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = coupleGlow;
      ctx.beginPath();
      ctx.arc(width * 0.5, coupleY - 10, 100, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      
      // Boy
      ctx.fillStyle = '#4169e1';
      ctx.fillRect(boyX - 10, coupleY - 5, 20, 30);
      ctx.fillStyle = '#e8c4a0';
      ctx.beginPath();
      ctx.arc(boyX, coupleY - 18, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2d2d2d';
      ctx.beginPath();
      ctx.arc(boyX, coupleY - 22, 13, Math.PI, 0, true);
      ctx.fill();
      ctx.fillStyle = '#000';
      ctx.fillRect(boyX - 4, coupleY - 19, 2, 2);
      ctx.fillRect(boyX + 2, coupleY - 19, 2, 2);
      ctx.fillRect(boyX - 3, coupleY - 13, 6, 2);
      
      // Girl
      ctx.fillStyle = '#ff69b4';
      ctx.fillRect(girlX - 10, coupleY - 5, 20, 30);
      ctx.fillStyle = '#e8c4a0';
      ctx.beginPath();
      ctx.arc(girlX, coupleY - 18, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8B4513';
      ctx.beginPath();
      ctx.arc(girlX, coupleY - 22, 14, Math.PI, 0, true);
      ctx.fill();
      ctx.fillRect(girlX - 14, coupleY - 22, 5, 25);
      ctx.fillRect(girlX + 9, coupleY - 22, 5, 25);
      ctx.fillStyle = '#000';
      ctx.fillRect(girlX - 4, coupleY - 19, 2, 2);
      ctx.fillRect(girlX + 2, coupleY - 19, 2, 2);
      ctx.fillStyle = '#e74c3c';
      ctx.fillRect(girlX - 2, coupleY - 13, 4, 2);
      
      // Hearts between couple during finale
      if (phase === 'finale' || phase === 'response') {
        ctx.fillStyle = '#ff69b4';
        ctx.font = '18px Arial';
        for (let i = 0; i < 6; i++) {
          const heartY = coupleY - 50 - Math.sin(time * 2.5 + i * 0.8) * 25 - i * 12;
          const heartX = width * 0.5 + Math.sin(time * 1.5 + i * 0.7) * 30;
          ctx.globalAlpha = 0.7 + Math.sin(time * 3 + i) * 0.3;
          ctx.fillText('♥', heartX - 5, heartY);
        }
        ctx.globalAlpha = 1;
      }
      
      // Music notes floating
      if (musicStarted) {
        ctx.font = '22px Arial';
        ctx.fillStyle = '#ffd700';
        for (let i = 0; i < 10; i++) {
          const noteX = (width / 10) * i + 30 + Math.sin(time * 2 + i) * 20;
          const noteY = height * 0.25 + Math.sin(time * 1.8 + i * 0.6) * 40;
          ctx.globalAlpha = 0.4 + Math.sin(time * 2 + i) * 0.3;
          ctx.fillText(i % 2 === 0 ? '♪' : '♫', noteX, noteY);
        }
        ctx.globalAlpha = 1;
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [stars, shootingStars, phase, musicStarted]);

  // Handle dialogue progression
  const advanceDialogue = () => {
    if (phase === 'intro') {
      if (dialogueIndex < DIALOGUE_SCRIPT.length - 1) {
        const nextIndex = dialogueIndex + 1;
        setDialogueIndex(nextIndex);
        setCurrentDialogue(DIALOGUE_SCRIPT[nextIndex]);
        
        if (nextIndex === 3 && !musicStarted) {
          setMusicStarted(true);
          if (audioRef.current) {
            audioRef.current.play().catch(e => console.log('Audio play failed:', e));
          }
        }
      } else {
        setPhase('playing');
        setShowDialogue(false);
        
        if (audioRef.current) {
          audioRef.current.ontimeupdate = () => {
            const audio = audioRef.current;
            if (audio && audio.duration && !finaleTriggered.current) {
              const timeLeft = audio.duration - audio.currentTime;
              if (timeLeft <= 45) {
                finaleTriggered.current = true;
                setPhase('finale');
                setDialogueIndex(0);
                setCurrentDialogue(FINAL_DIALOGUE[0]);
                setShowDialogue(true);
                audio.volume = 0.4;
              }
            }
          };
        }
      }
    } else if (phase === 'finale') {
      if (dialogueIndex < FINAL_DIALOGUE.length - 1) {
        const nextIndex = dialogueIndex + 1;
        setDialogueIndex(nextIndex);
        setCurrentDialogue(FINAL_DIALOGUE[nextIndex]);
      } else {
        setPhase('response');
        setShowResponse(true);
      }
    }
  };

  const handleResponse = (answer) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    onComplete(answer);
  };

  return (
    <div className="concert-scene">
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={500} 
        className="concert-canvas"
      />
      
      <audio ref={audioRef}>
        <source src="/song.mp3" type="audio/mpeg" />
      </audio>
      
      {showDialogue && (
        <div className="dialogue-box" onClick={advanceDialogue}>
          <div className={`dialogue-speaker ${currentDialogue.speaker}`}>
            {currentDialogue.speaker === 'boy' ? 'Him' : 
             currentDialogue.speaker === 'girl' ? 'You' : '...'}
          </div>
          <p className="dialogue-text">{currentDialogue.text}</p>
          <span className="dialogue-continue">Click to continue...</span>
        </div>
      )}
      
      {phase === 'playing' && !showDialogue && (
        <div className="enjoying-music">
          <p>Enjoying the music together...</p>
          <span className="music-icon">♪ ♫ ♪</span>
        </div>
      )}
      
      {showResponse && (
        <div className="response-overlay">
          <div className="response-box">
            <h2 className="response-question">Will you be my Valentine?</h2>
            <div className="response-buttons">
              <button 
                className="response-btn yes-btn"
                onClick={() => handleResponse('yes')}
              >
                Yes!
              </button>
              <button 
                className="response-btn also-yes-btn"
                onClick={() => handleResponse('yes')}
              >
                Of course!
              </button>
            </div>
          </div>
        </div>
      )}
      
      {phase !== 'response' && (
        <button className="skip-btn" onClick={() => {
          finaleTriggered.current = true;
          setPhase('finale');
          setDialogueIndex(0);
          setCurrentDialogue(FINAL_DIALOGUE[0]);
          setShowDialogue(true);
          if (audioRef.current) {
            audioRef.current.volume = 0.4;
          }
        }}>
          Skip to proposal
        </button>
      )}
    </div>
  );
}

export default ConcertScene;
