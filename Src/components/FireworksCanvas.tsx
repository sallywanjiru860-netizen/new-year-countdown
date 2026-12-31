import { useEffect, useRef } from 'react';

type Point = { x: number; y: number };
type BurstPattern = 'star' | 'heart' | 'flower' | 'spiral' | 'ring';

type Rocket = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  velocityY: number;
  color: string;
  message: string | null;
  messageCenterX?: number;
  messageMaxWidth?: number;
  finale?: boolean;
  trail: Point[];
};

type BurstParticle = Point & {
  previousX: number;
  previousY: number;
  velocityX: number;
  velocityY: number;
  alpha: number;
  color: string;
};

type MessageParticle = Point & {
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  age: number;
  revealFrames: number;
  maxAge: number;
  fadeStart: number;
  size: number;
  alpha: number;
  color: string;
  phase: number;
};

const colors = ['#f0aa56', '#c47c2b', '#fff1d2', '#e38d45', '#ffe0a3', '#df634a', '#9baf75', '#f5cb6b'];
const patterns: BurstPattern[] = ['star', 'heart', 'flower', 'spiral', 'ring'];
const messages = ['SAWELA CAPELLA LODGE', 'WELCOME TO 2027'];
const maxTextAge = 168;
const frameInterval = 1000 / 40;

function getPatternPoint(pattern: BurstPattern, progress: number): Point {
  const angle = progress * Math.PI * 2;

  if (pattern === 'ring') {
    return { x: Math.cos(angle) * 92, y: Math.sin(angle) * 92 };
  }

  if (pattern === 'flower') {
    const radius = 74 + Math.cos(angle * 6) * 19;
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
  }

  if (pattern === 'spiral') {
    const spiralAngle = progress * Math.PI * 5;
    const radius = 12 + progress * 92;
    return { x: Math.cos(spiralAngle) * radius, y: Math.sin(spiralAngle) * radius };
  }

  if (pattern === 'heart') {
    const sine = Math.sin(angle);
    return {
      x: 4.6 * 16 * sine ** 3,
      y: -4.6 * (13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)),
    };
  }

  const point = progress * 10;
  const edge = Math.floor(point) % 10;
  const fraction = point - Math.floor(point);
  const vertex = (index: number): Point => {
    const vertexAngle = -Math.PI / 2 + index * Math.PI / 5;
    const radius = index % 2 === 0 ? 102 : 43;
    return { x: Math.cos(vertexAngle) * radius, y: Math.sin(vertexAngle) * radius };
  };
  const start = vertex(edge);
  const end = vertex(edge + 1);
  return {
    x: start.x + (end.x - start.x) * fraction,
    y: start.y + (end.y - start.y) * fraction,
  };
}

function createMessageParticles(
  message: string,
  centerX: number,
  centerY: number,
  originX: number,
  originY: number,
  maxWidth = window.innerWidth * 0.94,
  finale = false,
): MessageParticle[] {
  const textCanvas = document.createElement('canvas');
  const textContext = textCanvas.getContext('2d');
  if (!textContext) return [];

  const fontSize = Math.max(20, Math.min(58, Math.floor(maxWidth / (message.length * 0.52))));
  textContext.font = `700 ${fontSize}px "DM Sans", Arial, sans-serif`;
  const measuredWidth = Math.min(maxWidth, Math.ceil(textContext.measureText(message).width));
  textCanvas.width = Math.ceil(measuredWidth) + 12;
  textCanvas.height = Math.ceil(fontSize * 1.45);
  textContext.font = `700 ${fontSize}px "DM Sans", Arial, sans-serif`;
  textContext.textAlign = 'center';
  textContext.textBaseline = 'middle';
  textContext.fillStyle = '#fff4df';
  textContext.fillText(message, textCanvas.width / 2, textCanvas.height / 2, measuredWidth);

  const pixels = textContext.getImageData(0, 0, textCanvas.width, textCanvas.height).data;
  const step = Math.max(3, Math.round(fontSize / 8));
  const points: Point[] = [];

  for (let y = 0; y < textCanvas.height; y += step) {
    for (let x = 0; x < textCanvas.width; x += step) {
      if (pixels[(y * textCanvas.width + x) * 4 + 3] > 128) points.push({ x, y });
    }
  }

  const particleLimit = finale ? 150 : window.innerWidth < 520 ? 240 : 360;
  const pointStep = Math.max(1, Math.ceil(points.length / particleLimit));
  const revealFrames = finale ? 30 : 42;
  const maxAge = finale ? 82 : maxTextAge;
  const fadeStart = finale ? 64 : 120;
  const particles: MessageParticle[] = [];

  for (let index = 0; index < points.length; index += pointStep) {
    const point = points[index];
    particles.push({
      x: originX,
      y: originY,
      originX,
      originY,
      targetX: centerX + point.x - textCanvas.width / 2,
      targetY: centerY + point.y - textCanvas.height / 2,
      age: 0,
      revealFrames,
      maxAge,
      fadeStart,
      size: index % 8 === 0 ? 6 : 5,
      alpha: 0,
      color: index % 8 === 0 ? colors[0] : '#fff4df',
      phase: Math.random() * Math.PI * 2,
    });
  }

  return particles;
}

type FireworksCanvasProps = {
  year: number;
};

export function FireworksCanvas({ year }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame = 0;
    let lastFrame = 0;
    let lastLaunch = -3000;
    let lastBonusBurst = -320;
    let bonusBurstsRemaining = 100;
    let sceneStartTime: number | null = null;
    let nextFinaleTime = 11500;
    let finaleStartTime: number | null = null;
    let finaleWordIndex = 0;
    let finaleCycle = 0;
    let messageIndex = 0;
    let rocketCount = 0;
    let burstIndex = 0;
    let rockets: Rocket[] = [];
    let burstParticles: BurstParticle[] = [];
    let messageParticles: MessageParticle[] = [];
    const finaleWordOffsets = [5000, 8000, 12000];
    const finaleGroups = [
      { message: 'SAWELA', centerX: 0.25, centerY: 0.44, spread: 0.22, textWidth: 0.34, count: 7 },
      { message: 'CAPELLA', centerX: 0.75, centerY: 0.44, spread: 0.22, textWidth: 0.34, count: 7 },
      { message: 'LODGE', centerX: 0.5, centerY: 0.76, spread: 0.32, textWidth: 0.46, count: 5 },
    ];
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = (): void => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const launchRocket = (): void => {
      const writesMessage = rocketCount % 3 === 0;
      const currentMessage = messageIndex % messages.length;
      const x = width * (0.08 + Math.random() * 0.84);
      rockets.push({
        x,
        y: height + 12,
        targetX: writesMessage
          ? width * (0.5 + (Math.random() - 0.5) * 0.1)
          : width * (0.12 + Math.random() * 0.76),
        targetY: writesMessage
          ? height * (currentMessage === 0 ? 0.14 : 0.245)
          : height * (0.16 + Math.random() * 0.5),
        velocityY: -10.5 - Math.random() * 1.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        message: writesMessage ? messages[currentMessage].replace('2027', String(year)) : null,
        trail: [],
      });
      rocketCount += 1;
      if (writesMessage) messageIndex += 1;
    };

    const launchBurst = (
      x: number,
      y: number,
      pattern: BurstPattern = patterns[burstIndex % patterns.length],
      radiusScale = 1,
      particleCount = 36,
    ): void => {
      const colorShift = burstIndex % colors.length;
      burstIndex += 1;

      for (let index = 0; index < particleCount; index += 1) {
        const progress = (index + Math.random() * 0.18) / particleCount;
        const point = getPatternPoint(pattern, progress);
        const angle = progress * Math.PI * 2;
        burstParticles.push({
          x,
          y,
          previousX: x,
          previousY: y,
          velocityX: (point.x * radiusScale + Math.cos(angle) * 5) / 42,
          velocityY: (point.y * radiusScale + Math.sin(angle) * 5) / 42,
          alpha: 1,
          color: colors[(Math.floor(index / (particleCount / colors.length)) + colorShift) % colors.length],
        });
      }
    };

    const launchOpeningVolley = (): void => {
      const flightFrames = 42;
      const gravityDistance = 0.012 * flightFrames * (flightFrames - 1) / 2;

      for (let index = 0; index < 30; index += 1) {
        const x = width * (0.06 + (0.88 * index) / 29);
        const targetY = height * (0.18 + Math.random() * 0.3);
        const distance = height + 12 - targetY;

        rockets.push({
          x,
          y: height + 12,
          targetX: x,
          targetY,
          velocityY: -(distance - gravityDistance) / flightFrames,
          color: colors[index % colors.length],
          message: null,
          finale: true,
          trail: [],
        });
      }
    };

    const launchFinaleVolley = (groupIndex: number | null): void => {
      const groups = groupIndex === null ? finaleGroups : [finaleGroups[groupIndex]];
      const flightFrames = 42;
      let finaleRocketIndex = 0;

      for (const group of groups) {
        for (let index = 0; index < group.count; index += 1) {
          const spreadOffset = (index / (group.count - 1) - 0.5) * group.spread;
          const x = width * (group.centerX + spreadOffset);
          const targetY = height * group.centerY;
          const distance = height + 12 - targetY;
          const gravityDistance = 0.012 * flightFrames * (flightFrames - 1) / 2;
          const velocityY = -(distance - gravityDistance) / flightFrames;
          const isWordRocket = index === Math.floor(group.count / 2);

          rockets.push({
            x,
            y: height + 12,
            targetX: x,
            targetY,
            velocityY,
            color: colors[finaleRocketIndex % colors.length],
            message: isWordRocket ? group.message : null,
            messageCenterX: width * group.centerX,
            messageMaxWidth: width * group.textWidth,
            finale: true,
            trail: [],
          });
          finaleRocketIndex += 1;
        }
      }
    };

    const animate = (time: number): void => {
      if (time - lastFrame < frameInterval) {
        animationFrame = window.requestAnimationFrame(animate);
        return;
      }
      lastFrame = time;

      if (sceneStartTime === null) {
        sceneStartTime = time;
        lastLaunch = time;
        launchOpeningVolley();
      }
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      const sceneElapsed = time - sceneStartTime;
      if (sceneElapsed >= nextFinaleTime) {
        if (finaleStartTime === null) {
          finaleStartTime = sceneElapsed;
          launchFinaleVolley(null);
          nextFinaleTime = finaleStartTime + finaleWordOffsets[0];
        } else {
          launchFinaleVolley(finaleWordIndex);
          if (finaleWordIndex === finaleGroups.length - 1) {
            finaleCycle += 1;
            finaleWordIndex = 0;
          } else {
            finaleWordIndex += 1;
          }
          nextFinaleTime = finaleStartTime + finaleCycle * finaleWordOffsets[2] + finaleWordOffsets[finaleWordIndex];
        }
      }

      if (time - lastLaunch >= 1150) {
        launchRocket();
        lastLaunch = time;
      }

      if (bonusBurstsRemaining > 0 && time - lastBonusBurst >= 320) {
        const x = width * (0.04 + Math.random() * 0.92);
        const y = height * (0.1 + Math.random() * 0.65);
        const pattern = patterns[Math.floor(Math.random() * patterns.length)];
        const radiusScale = 0.48 + Math.random() * 0.55;
        const particleCount = 20 + Math.floor(Math.random() * 9);
        launchBurst(x, y, pattern, radiusScale, particleCount);
        bonusBurstsRemaining -= 1;
        lastBonusBurst = time;
      }

      const activeRockets: Rocket[] = [];
      for (const rocket of rockets) {
        rocket.x += (rocket.targetX - rocket.x) * 0.04;
        rocket.y += rocket.velocityY;
        rocket.velocityY -= 0.012;
        rocket.trail.push({ x: rocket.x, y: rocket.y });
        if (rocket.trail.length > 12) rocket.trail.shift();

        if (rocket.y <= rocket.targetY) {
          const burstY = rocket.y - Math.min(78, height * 0.09);
          const writesMessage = rocket.message !== null;
          const flareOffset = Math.min(width * (writesMessage ? 0.42 : 0.18), writesMessage ? 380 : 220);
          const flareY = Math.max(height * 0.045, burstY - Math.min(34, height * 0.05));
          if (rocket.finale) {
            launchBurst(rocket.x, burstY, patterns[burstIndex % patterns.length], 0.72, 24);
            if (writesMessage) {
              const wordFlareOffset = Math.min(width * 0.035, 42);
              launchBurst(Math.max(16, rocket.x - wordFlareOffset), flareY, 'star', 0.32, 12);
              launchBurst(Math.min(width - 16, rocket.x + wordFlareOffset), flareY, 'star', 0.32, 12);
            }
          } else {
            launchBurst(rocket.x, burstY);
            launchBurst(Math.max(16, rocket.x - flareOffset), flareY, 'star', writesMessage ? 0.42 : 0.5, 18);
            launchBurst(Math.min(width - 16, rocket.x + flareOffset), flareY, 'star', writesMessage ? 0.42 : 0.5, 18);
          }
          if (rocket.message) {
            messageParticles.push(
              ...createMessageParticles(
                rocket.message,
                rocket.messageCenterX ?? width / 2,
                rocket.targetY,
                rocket.x,
                rocket.y,
                rocket.messageMaxWidth ?? width * 0.94,
                rocket.finale ?? false,
              ),
            );
          }
          continue;
        }

        context.beginPath();
        context.moveTo(rocket.trail[0].x, rocket.trail[0].y);
        for (let index = 1; index < rocket.trail.length; index += 1) {
          context.lineTo(rocket.trail[index].x, rocket.trail[index].y);
        }
        context.strokeStyle = rocket.color;
        context.globalAlpha = 0.82;
        context.lineWidth = 2;
        context.lineCap = 'round';
        context.stroke();
        context.beginPath();
        context.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
        context.fillStyle = '#fff4df';
        context.globalAlpha = 1;
        context.fill();
        activeRockets.push(rocket);
      }
      rockets = activeRockets;

      let activeBurstCount = 0;
      for (const particle of burstParticles) {
        if (particle.alpha > 0.035) burstParticles[activeBurstCount++] = particle;
      }
      burstParticles.length = activeBurstCount;

      for (const particle of burstParticles) {
        particle.previousX = particle.x;
        particle.previousY = particle.y;
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        particle.velocityX *= 0.99;
        particle.velocityY = particle.velocityY * 0.99 + 0.008;
        particle.alpha -= 0.018;

        context.beginPath();
        context.moveTo(particle.previousX, particle.previousY);
        context.lineTo(particle.x, particle.y);
        context.strokeStyle = particle.color;
        context.globalAlpha = Math.max(0, particle.alpha);
        context.lineWidth = 1.7;
        context.stroke();
      }

      let activeMessageCount = 0;
      for (const particle of messageParticles) {
        if (particle.age < particle.maxAge) messageParticles[activeMessageCount++] = particle;
      }
      messageParticles.length = activeMessageCount;

      for (const particle of messageParticles) {
        particle.age += 1;
        if (particle.age < particle.revealFrames) {
          const progress = particle.age / particle.revealFrames;
          const eased = 1 - (1 - progress) ** 3;
          particle.x = particle.originX + (particle.targetX - particle.originX) * eased;
          particle.y = particle.originY + (particle.targetY - particle.originY) * eased;
          particle.alpha = Math.min(1, particle.age / Math.min(7, particle.revealFrames));
        } else {
          particle.x = particle.targetX + Math.sin(time * 0.005 + particle.phase) * 1.2;
          particle.y = particle.targetY + Math.cos(time * 0.004 + particle.phase) * 1.2;
          particle.alpha = particle.age < particle.fadeStart
            ? 1
            : Math.max(0, 1 - (particle.age - particle.fadeStart) / (particle.maxAge - particle.fadeStart));
        }

        context.globalAlpha = particle.alpha;
        context.fillStyle = particle.color;
        context.fillRect(
          particle.x - particle.size / 2,
          particle.y - particle.size / 2,
          particle.size,
          particle.size,
        );
      }

      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';
      animationFrame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      context.clearRect(0, 0, width, height);
    };
  }, [year]);

  return <canvas className="pointer-events-none absolute inset-0 z-[2] mix-blend-screen" ref={canvasRef} aria-hidden="true" />;
}
