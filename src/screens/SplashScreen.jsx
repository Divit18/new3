import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import './SplashScreen.css';

export default function SplashScreen() {
  const { navigate } = useApp();
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    let w, h, animId;
    let time = 0;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.scale(dpr, dpr);
    }
    resize();
    window.addEventListener('resize', resize);

    const cities = [
      { x: 0.15, y: 0.35, name: 'NYC' },
      { x: 0.42, y: 0.3, name: 'LON' },
      { x: 0.48, y: 0.38, name: 'PAR' },
      { x: 0.55, y: 0.55, name: 'DXB' },
      { x: 0.68, y: 0.35, name: 'DEL' },
      { x: 0.78, y: 0.5, name: 'SIN' },
      { x: 0.88, y: 0.3, name: 'TKY' },
      { x: 0.25, y: 0.65, name: 'SAO' },
      { x: 0.82, y: 0.7, name: 'SYD' },
    ];

    const routes = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [4, 6], [0, 7], [5, 8],
    ];

    const clouds = Array.from({ length: 6 }, () => ({
      x: Math.random() * w,
      y: h * 0.15 + Math.random() * h * 0.3,
      speed: 0.2 + Math.random() * 0.3,
      size: 40 + Math.random() * 60,
      opacity: 0.04 + Math.random() * 0.06,
    }));

    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 1 + Math.random() * 2,
      speed: 0.1 + Math.random() * 0.2,
      opacity: 0.1 + Math.random() * 0.2,
    }));

    function drawCloud(x, y, size, opacity) {
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.ellipse(x, y, size, size * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - size * 0.4, y + size * 0.1, size * 0.6, size * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + size * 0.4, y + size * 0.1, size * 0.5, size * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawRoute(from, to, progress) {
      const fx = from.x * w, fy = from.y * h;
      const tx = to.x * w, ty = to.y * h;
      const mx = (fx + tx) / 2, my = Math.min(fy, ty) - 40;

      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(mx, my, tx, ty);

      const grad = ctx.createLinearGradient(fx, fy, tx, ty);
      grad.addColorStop(0, 'rgba(11, 87, 208, 0.15)');
      grad.addColorStop(0.5, 'rgba(11, 87, 208, 0.3)');
      grad.addColorStop(1, 'rgba(11, 87, 208, 0.15)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = -time * 2;
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving dot along route
      const t = (Math.sin(time * 0.8 + from.x * 10) + 1) / 2;
      const px = (1 - t) * (1 - t) * fx + 2 * (1 - t) * t * mx + t * t * tx;
      const py = (1 - t) * (1 - t) * fy + 2 * (1 - t) * t * my + t * t * ty;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11, 87, 208, 0.6)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11, 87, 208, 0.15)';
      ctx.fill();
    }

    function drawCity(city) {
      const x = city.x * w, y = city.y * h;
      const pulse = Math.sin(time * 2 + city.x * 20) * 0.3 + 0.7;

      // Glow
      ctx.beginPath();
      ctx.arc(x, y, 8 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(11, 87, 208, ${0.08 * pulse})`;
      ctx.fill();

      // Dot
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11, 87, 208, 0.7)';
      ctx.fill();

      // Label
      ctx.font = '500 10px Inter, sans-serif';
      ctx.fillStyle = 'rgba(11, 87, 208, 0.5)';
      ctx.textAlign = 'center';
      ctx.fillText(city.name, x, y + 18);
    }

    function animate() {
      time += 0.016;
      ctx.clearRect(0, 0, w, h);

      // Background gradient
      const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.7);
      bgGrad.addColorStop(0, '#f0f4ff');
      bgGrad.addColorStop(1, '#e8edf8');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Particles
      particles.forEach(p => {
        p.y -= p.speed;
        if (p.y < 0) { p.y = h; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(11, 87, 208, ${p.opacity})`;
        ctx.fill();
      });

      // Clouds
      clouds.forEach(c => {
        c.x += c.speed;
        if (c.x > w + c.size * 2) c.x = -c.size * 2;
        drawCloud(c.x, c.y + Math.sin(time + c.x * 0.01) * 5, c.size, c.opacity);
      });

      // Routes
      routes.forEach(([fi, ti]) => {
        drawRoute(cities[fi], cities[ti], time);
      });

      // Cities
      cities.forEach(c => drawCity(c));

      // Airplane
      const planeProgress = (time * 0.15) % 1;
      const fi = cities[4], ti = cities[6];
      const fx = fi.x * w, fy = fi.y * h;
      const tx = ti.x * w, ty = ti.y * h;
      const mx = (fx + tx) / 2, my = Math.min(fy, ty) - 50;
      const t = planeProgress;
      const ax = (1 - t) * (1 - t) * fx + 2 * (1 - t) * t * mx + t * t * tx;
      const ay = (1 - t) * (1 - t) * fy + 2 * (1 - t) * t * my + t * t * ty;

      ctx.save();
      ctx.translate(ax, ay);
      const angle = Math.atan2(
        2 * (1 - t) * (my - fy) + 2 * t * (ty - my),
        2 * (1 - t) * (mx - fx) + 2 * t * (tx - mx)
      );
      ctx.rotate(angle);
      ctx.font = '18px sans-serif';
      ctx.fillText('✈', -9, 6);
      ctx.restore();

      animId = requestAnimationFrame(animate);
    }

    animate();

    // Progress simulation
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 2;
      });
    }, 50);

    // Show logo after short delay
    setTimeout(() => setShowLogo(true), 400);

    // Auto-advance
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => navigate('home'), 600);
    }, 3200);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(interval);
      clearTimeout(timer);
      window.removeEventListener('resize', resize);
    };
  }, [navigate]);

  return (
    <div className={`splash ${exiting ? 'splash-exit' : ''}`}>
      <canvas ref={canvasRef} className="splash-canvas" />
      <div className="splash-overlay">
        <div className={`splash-logo ${showLogo ? 'visible' : ''}`}>
          <div className="splash-icon">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <circle cx="28" cy="28" r="28" fill="url(#splashGrad)" />
              <path d="M36 22L28 16l-8 6v12l8 6 8-6V22z" fill="white" opacity="0.9"/>
              <path d="M28 16v12l8 6" stroke="white" strokeWidth="1.5" opacity="0.5"/>
              <path d="M28 28l-8 6" stroke="white" strokeWidth="1.5" opacity="0.5"/>
              <path d="M20 22l8 6 8-6" stroke="white" strokeWidth="1.5" opacity="0.3"/>
              <defs>
                <linearGradient id="splashGrad" x1="0" y1="0" x2="56" y2="56">
                  <stop stopColor="#0B57D0" />
                  <stop offset="1" stopColor="#4285F4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1 className="splash-title">Voyage<span>AI</span></h1>
          <p className="splash-tagline">Your journey, reimagined</p>
        </div>
        <div className={`splash-progress ${showLogo ? 'visible' : ''}`}>
          <div className="splash-progress-track">
            <div className="splash-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
