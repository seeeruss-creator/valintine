import { useState, useEffect, useRef } from 'react';
import './FinalScene.css';

function FinalScene() {
  const [phase, setPhase] = useState('fadeIn');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showLetter, setShowLetter] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  const [hearts, setHearts] = useState([]);
  const canvasRef = useRef(null);

  const dialogues = [
    "I found what I was looking for...",
    "I realized...",
    "You are my sunflower 🌻",
  ];

  useEffect(() => {
    // Fade in effect
    const timer = setTimeout(() => {
      setPhase('princess');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase !== 'princess') return;
    
    // Auto-advance dialogue
    if (dialogueIndex < dialogues.length - 1) {
      const timer = setTimeout(() => {
        setDialogueIndex(d => d + 1);
      }, 2500);
      return () => clearTimeout(timer);
    } else {
      // Show letter after last dialogue
      const timer = setTimeout(() => {
        setShowLetter(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [phase, dialogueIndex, dialogues.length]);

  // Hearts explosion animation
  useEffect(() => {
    if (!showComplete) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const heartParticles = [];
    for (let i = 0; i < 100; i++) {
      heartParticles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.5) * 15 - 5,
        size: Math.random() * 20 + 10,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        opacity: 1,
        color: ['#ff69b4', '#ff1493', '#ffd700', '#ffb6c1', '#ff6b6b'][Math.floor(Math.random() * 5)]
      });
    }

    const drawHeart = (x, y, size, rotation, color, opacity) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, size / 4);
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, size / 4);
      ctx.bezierCurveTo(-size / 2, size / 2, 0, size * 0.75, 0, size);
      ctx.bezierCurveTo(0, size * 0.75, size / 2, size / 2, size / 2, size / 4);
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, size / 4);
      ctx.fill();
      ctx.restore();
    };

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      heartParticles.forEach(h => {
        h.x += h.vx;
        h.y += h.vy;
        h.vy += 0.2; // Gravity
        h.rotation += h.rotationSpeed;
        h.opacity -= 0.008;
        
        if (h.opacity > 0) {
          drawHeart(h.x, h.y, h.size, h.rotation, h.color, h.opacity);
        }
      });
      
      if (heartParticles.some(h => h.opacity > 0)) {
        animationId = requestAnimationFrame(animate);
      }
    };
    animate();

    return () => cancelAnimationFrame(animationId);
  }, [showComplete]);

  const handleAnswer = () => {
    setShowLetter(false);
    setShowComplete(true);
    setHearts(Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: Math.random() * 2 + 3
    })));
  };

  return (
    <div className={`final-scene ${phase}`}>
      {showComplete && <canvas ref={canvasRef} className="hearts-canvas" />}
      
      <div className="golden-overlay"></div>
      
      {phase === 'princess' && !showLetter && !showComplete && (
        <div className="princess-container">
          <div className="sunflower-princess">
            <div className="princess-glow"></div>
            <div className="princess-body">
              {/* Crown */}
              <div className="princess-crown">👑</div>
              {/* Face */}
              <div className="princess-face">
                <div className="princess-eyes">
                  <span className="eye">◕</span>
                  <span className="eye">◕</span>
                </div>
                <div className="princess-blush left"></div>
                <div className="princess-blush right"></div>
                <div className="princess-smile">◡</div>
              </div>
              {/* Dress */}
              <div className="princess-dress">
                <div className="sunflower-petal p1"></div>
                <div className="sunflower-petal p2"></div>
                <div className="sunflower-petal p3"></div>
                <div className="sunflower-petal p4"></div>
                <div className="sunflower-petal p5"></div>
                <div className="sunflower-petal p6"></div>
                <div className="sunflower-petal p7"></div>
                <div className="sunflower-petal p8"></div>
                <div className="dress-center"></div>
              </div>
            </div>
          </div>
          
          <div className="dialogue-final">
            <p className="dialogue-final-text">{dialogues[dialogueIndex]}</p>
          </div>
        </div>
      )}
      
      {showLetter && (
        <div className="letter-container">
          <div className="letter">
            <div className="letter-header">💛</div>
            <h2 className="letter-title">Will you be my Valentine?</h2>
            <div className="letter-content">
              <p>I love you so much babyyyy mhieema 💛</p>
              <p>Thank you for staying.</p>
              <p>Thank you for loving me.</p>
              <p>You make my world warm like the sun.</p>
              <p className="letter-special">I'd choose you in every universe. ✨</p>
              <p className="letter-special">You're my safe place. 🏠💕</p>
            </div>
            <div className="letter-signature">
              Forever yours 💛
            </div>
            
            <div className="letter-buttons">
              <button className="answer-btn" onClick={handleAnswer}>
                💛 Yes
              </button>
              <button className="answer-btn" onClick={handleAnswer}>
                💛 Of course yes
              </button>
            </div>
          </div>
        </div>
      )}
      
      {showComplete && (
        <div className="complete-screen">
          <div className="complete-content">
            <h1 className="complete-title">Mission Complete 💛</h1>
            <p className="complete-subtitle">Thank you for playing, mhieema!</p>
            <p className="complete-message">I love you forever and always 🌻</p>
            <div className="complete-hearts">
              {hearts.map(h => (
                <span 
                  key={h.id} 
                  className="floating-heart"
                  style={{
                    left: `${h.left}%`,
                    animationDelay: `${h.delay}s`,
                    animationDuration: `${h.duration}s`
                  }}
                >
                  💛
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FinalScene;
