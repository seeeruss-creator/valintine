import { useEffect, useRef } from 'react';
import './LandingPage.css';

function LandingPage({ onStart }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Stars and hearts
    const particles = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedY: Math.random() * 0.5 + 0.2,
        speedX: Math.random() * 0.3 - 0.15,
        type: Math.random() > 0.7 ? 'heart' : 'star',
        opacity: Math.random() * 0.5 + 0.5,
        twinkle: Math.random() * Math.PI * 2
      });
    }

    const drawHeart = (x, y, size, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = '#ffb6c1';
      ctx.beginPath();
      ctx.moveTo(x, y + size / 4);
      ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
      ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.75, x, y + size);
      ctx.bezierCurveTo(x, y + size * 0.75, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
      ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (x, y, size, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = '#fff9c4';
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      
      // Glow effect
      ctx.shadowBlur = size * 3;
      ctx.shadowColor = '#fff9c4';
      ctx.fill();
      ctx.restore();
    };

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.twinkle += 0.05;
        
        const twinkleOpacity = p.opacity * (0.5 + Math.sin(p.twinkle) * 0.5);
        
        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        
        if (p.type === 'heart') {
          drawHeart(p.x, p.y, p.size * 4, twinkleOpacity);
        } else {
          drawStar(p.x, p.y, p.size, twinkleOpacity);
        }
      });
      
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="landing-page">
      <canvas ref={canvasRef} className="particle-canvas" />
      
      <div className="landing-content">
        <div className="pixel-title">
          <span className="title-text">Something Special For</span>
          <span className="title-text highlight">mhieema 💛</span>
        </div>
        
        <p className="subtitle">
          I made something just for you...
        </p>
        
        <button className="start-button" onClick={onStart}>
          <span className="button-text">Let's Go 😌</span>
          <span className="button-glow"></span>
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
