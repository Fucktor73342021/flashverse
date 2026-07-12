import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  isText: boolean;
  active: boolean;
  brightness: number;
}

export default function CanvasRaster() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    const ctxEl = canvasEl.getContext("2d");
    if (!ctxEl) return;

    const canvas = canvasEl;
    const ctx = ctxEl;

    const PARTICLE_SIZE = 2;
    const GAP = 4;
    const CANVAS_W = 800;
    const CANVAS_H = 300;

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;

    let dots: Dot[] = [];
    let isDragging = false;
    let animId: number;

    function init() {
      // Offscreen canvas for text sampling
      const offscreen = document.createElement("canvas");
      offscreen.width = CANVAS_W;
      offscreen.height = CANVAS_H;
      const offCtx = offscreen.getContext("2d")!;

      offCtx.fillStyle = "white";
      offCtx.font = 'bold 120px "DM Serif Display", serif';
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillText("AI Plant", CANVAS_W / 2, CANVAS_H / 2);

      const imageData = offCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
      const textPixelSet = new Set<string>();

      for (let i = 0; i < imageData.data.length; i += 4) {
        if (imageData.data[i + 3] > 128) {
          const px = (i / 4) % CANVAS_W;
          const py = Math.floor(i / 4 / CANVAS_W);
          textPixelSet.add(`${px},${py}`);
        }
      }

      // Build dot grid
      dots = [];
      for (let x = 0; x < CANVAS_W; x += GAP) {
        for (let y = 0; y < CANVAS_H; y += GAP) {
          let isText = false;
          for (let dx = 0; dx < GAP && !isText; dx++) {
            for (let dy = 0; dy < GAP && !isText; dy++) {
              if (textPixelSet.has(`${x + dx},${y + dy}`)) {
                isText = true;
              }
            }
          }
          if (isText) {
            dots.push({ x, y, isText: true, active: false, brightness: 0 });
          }
        }
      }
    }

    function draw() {
      animId = requestAnimationFrame(draw);

      ctx.fillStyle = "#0f0f0f";
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      dots.forEach((dot) => {
        if (!dot.isText) return;

        if (dot.active) {
          dot.brightness = Math.min(1, dot.brightness + 0.15);
        } else {
          dot.brightness = Math.max(0, dot.brightness - 0.08);
        }

        if (dot.brightness > 0) {
          const alpha = dot.brightness;
          const size = PARTICLE_SIZE * (0.5 + dot.brightness * 0.5);

          let r: number, g: number, b: number;
          if (dot.active) {
            r = 200;
            g = 169;
            b = 110;
          } else {
            r = 40;
            g = 40;
            b = 40;
          }

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    function handleMouseMove(e: MouseEvent) {
      if (!isDragging) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = CANVAS_W / rect.width;
      const scaleY = CANVAS_H / rect.height;
      const mx = (e.clientX - rect.left) * scaleX;
      const my = (e.clientY - rect.top) * scaleY;

      dots.forEach((dot) => {
        if (!dot.isText) return;
        const dx = dot.x - mx;
        const dy = dot.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 30) {
          dot.active = true;
        }
      });
    }

    function handleMouseDown() {
      isDragging = true;
    }

    function handleMouseUp() {
      isDragging = false;
    }

    // Wait for fonts to load before initializing
    document.fonts.ready.then(() => {
      init();
      draw();
    });

    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // Touch support
    canvas.addEventListener("touchstart", (e) => {
      isDragging = true;
      e.preventDefault();
    }, { passive: false });
    canvas.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      const scaleX = CANVAS_W / rect.width;
      const scaleY = CANVAS_H / rect.height;
      const mx = (touch.clientX - rect.left) * scaleX;
      const my = (touch.clientY - rect.top) * scaleY;

      dots.forEach((dot) => {
        if (!dot.isText) return;
        const dx = dot.x - mx;
        const dy = dot.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 30) {
          dot.active = true;
        }
      });
      e.preventDefault();
    }, { passive: false });
    window.addEventListener("touchend", () => {
      isDragging = false;
    });

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          maxWidth: 800,
          height: "auto",
          aspectRatio: "800 / 300",
          cursor: "crosshair",
          borderRadius: 8,
        }}
      />
      <p
        style={{
          fontFamily: '"Geist", sans-serif',
          fontSize: 14,
          fontWeight: 300,
          color: "var(--gold-muted)",
          marginTop: 16,
        }}
      >
        Drag to reveal the future
      </p>
    </div>
  );
}
