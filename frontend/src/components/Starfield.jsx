import React, { useEffect, useRef } from 'react';

// Canvas starfield with small lime/white squares, subtle twinkle
export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const count = Math.floor((w * h) / 14000);
    const stars = new Array(count).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      s: Math.random() * 2 + 0.5,
      p: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.015 + 0.005,
      c: Math.random() < 0.18 ? '#CDFF1A' : '#ffffff',
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        st.p += st.sp;
        const a = 0.25 + 0.6 * (Math.sin(st.p) * 0.5 + 0.5);
        ctx.globalAlpha = a;
        ctx.fillStyle = st.c;
        ctx.fillRect(st.x, st.y, st.s, st.s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" />;
}
