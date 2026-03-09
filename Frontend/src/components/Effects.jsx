import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export const CustomCursor = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] hidden md:block opacity-50 border border-slate-900 transition-colors duration-200"
      style={{ x: mouseX, y: mouseY, backgroundColor: 'rgba(129, 140, 248, 0.3)' }}
    />
  );
};

export const GlobalParticleBackground = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, particles = [], animationFrameId;
    let mouse = { x: null, y: null, radius: 100 };

    const handleMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const handleMouseLeave = () => { mouse.x = null; mouse.y = null; };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    const resize = () => {
      width = window.innerWidth; height = window.innerHeight; 
      canvas.width = width; canvas.height = height; initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width; this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 2.5 + 1.0; 
        const colors = ['56, 189, 248', '129, 140, 248', '124, 198, 254', '134, 239, 172', '15, 23, 42']; 
        this.colorBase = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.4 + 0.2; 
        this.fadeSpeed = Math.random() * 0.01 + 0.005; 
        this.fadingOut = Math.random() > 0.5;
      }
      update() {
        if (this.fadingOut) {
          this.opacity -= this.fadeSpeed; if (this.opacity <= 0.1) this.fadingOut = false; 
        } else {
          this.opacity += this.fadeSpeed; if (this.opacity >= 0.7) this.fadingOut = true; 
        }
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - this.x; let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const forceDirectionX = dx / distance; const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= forceDirectionX * force * 3; this.y -= forceDirectionY * force * 3;
          }
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.colorBase}, ${this.opacity})`;
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.min((width * height) / 12000, 75); 
      for (let i = 0; i < count; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => { p.update(); p.draw(); });
      animationFrameId = requestAnimationFrame(animate);
    };

    resize(); animate();
    return () => { 
      cancelAnimationFrame(animationFrameId); 
      window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 block pointer-events-none z-0" />;
};