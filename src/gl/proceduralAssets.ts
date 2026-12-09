import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

export function createNoiseTexture(size = 256): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(Math.random() * 255);
    img.data[i] = v;
    img.data[i + 1] = Math.floor(Math.random() * 255);
    img.data[i + 2] = Math.floor(Math.random() * 255);
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function createBrushMaskTexture(size = 512): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(size, size);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 65; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 40 + Math.random() * 140;
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    const val = Math.floor(90 + Math.random() * 165);
    g.addColorStop(0, `rgba(${val},${val},${val},0.45)`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createSkyTexture(w = 512, h = 1024): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(w, h);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#121211');
  g.addColorStop(0.28, '#20262b');
  g.addColorStop(0.58, '#4d6772');
  g.addColorStop(0.82, '#8b725e');
  g.addColorStop(1, '#121211');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Subtle painterly bands
  for (let i = 0; i < 40; i++) {
    const y = Math.random() * h;
    ctx.fillStyle = `rgba(255, 253, 224, ${0.015 + Math.random() * 0.03})`;
    ctx.fillRect(0, y, w, 6 + Math.random() * 24);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createTerrainRidgeTexture(
  w = 1024,
  h = 512,
  seed = 1,
  color = '#1b1d20'
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(w, h);
  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 16) {
    const t = x / w;
    const ridge =
      Math.sin(t * Math.PI * (2 + seed)) * 65 +
      Math.sin(t * Math.PI * (6 + seed * 2)) * 28 +
      Math.cos(t * Math.PI * 11) * 12;
    const y = h * (0.45 + seed * 0.08) - Math.abs(ridge);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, h * 0.18, 0, h);
  grad.addColorStop(0, color);
  grad.addColorStop(1, '#0d0e0f');
  ctx.fillStyle = grad;
  ctx.fill();

  // Warm rim highlight along ridge
  ctx.strokeStyle = 'rgba(255, 253, 224, 0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function createCloudTexture(seed = 0, size = 512): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(size, size);
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2 + seed;
    const dist = 40 + ((i * 37 + seed * 53) % 110);
    const x = size * 0.5 + Math.cos(angle) * dist * 1.15;
    const y = size * 0.5 + Math.sin(angle) * dist * 0.55;
    const r = 65 + ((i * 29) % 75);
    const g = ctx.createRadialGradient(x, y, 8, x, y, r);
    g.addColorStop(0, 'rgba(255, 245, 225, 0.32)');
    g.addColorStop(0.6, 'rgba(180, 195, 205, 0.14)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function createTerrainHeightmap(size = 512): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const h =
        0.5 +
        0.22 * Math.sin(u * 2.0 + Math.cos(v * 2.0)) +
        0.16 * Math.cos(v * 3.0 - Math.sin(u * 1.5)) +
        0.09 * Math.sin((u + v) * 4.0) +
        0.04 * Math.cos((u - v) * 7.0);
      const byte = Math.max(0, Math.min(255, Math.floor(h * 255)));
      const idx = (y * size + x) * 4;
      img.data[idx] = byte;
      img.data[idx + 1] = byte;
      img.data[idx + 2] = byte;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createProceduralHeroVideoCanvas(): {
  canvas: HTMLCanvasElement;
  texture: THREE.CanvasTexture;
  update: (time: number) => void;
} {
  const [c, ctx] = makeCanvas(640, 360);
  const texture = new THREE.CanvasTexture(c);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  const update = (time: number) => {
    const g = ctx.createLinearGradient(0, 0, 640, 360);
    g.addColorStop(0, '#141210');
    g.addColorStop(0.5, '#2b1c15');
    g.addColorStop(1, '#15181c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 640, 360);

    // Subtle moving industrial drafting arcs & precision scanlines
    ctx.save();
    ctx.translate(320, 180);
    ctx.rotate(time * 0.18);
    ctx.strokeStyle = 'rgba(255, 253, 224, 0.18)';
    ctx.lineWidth = 1.5;
    for (let r = 45; r <= 220; r += 35) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 1.45);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 253, 224, 0.32)';
    ctx.beginPath();
    ctx.arc(0, 0, 95, Math.PI * 0.2, Math.PI * 1.1);
    ctx.stroke();
    ctx.restore();

    texture.needsUpdate = true;
  };

  update(0);
  return { canvas: c, texture, update };
}

export interface GalleryCardAsset {
  title: string;
  subtitle: string;
  dataUrl: string;
  texture: THREE.CanvasTexture;
}

const GALLERY_ITEMS = [
  {
    code: '01',
    title: 'WhatsApp Log & Media Pipeline',
    subtitle: 'Python · Pattern Matching · Zero Manual Steps',
    accent: '#d8d5c8',
    bgA: '#16171a',
    bgB: '#281d22',
  },
  {
    code: '02',
    title: 'Multi-Platform Lead Collection',
    subtitle: 'n8n · Apify · Outscraper · GoHighLevel',
    accent: '#fffde0',
    bgA: '#15181c',
    bgB: '#25261e',
  },
  {
    code: '03',
    title: 'CRM Lead Routing & Notifications',
    subtitle: 'GoHighLevel · Meeting Architectures',
    accent: '#d8d5c8',
    bgA: '#17151a',
    bgB: '#241e29',
  },
  {
    code: '04',
    title: 'My Uni Groups (Android)',
    subtitle: 'Kotlin · Jetpack Compose · Room',
    accent: '#fffde0',
    bgA: '#141918',
    bgB: '#1d2724',
  },
  {
    code: '05',
    title: '16-Week Cold Calling Gantt & Report',
    subtitle: 'Business Analysis · Executive Visibility',
    accent: '#d8d5c8',
    bgA: '#1a1714',
    bgB: '#2b221c',
  },
  {
    code: '06',
    title: 'Dyes & Threads (dyesandthreads.pk)',
    subtitle: 'E-Commerce · Pricing · Positioning',
    accent: '#fffde0',
    bgA: '#191615',
    bgB: '#2b251e',
  },
];

export function createGalleryAssets(): GalleryCardAsset[] {
  return GALLERY_ITEMS.map((item) => {
    const [c, ctx] = makeCanvas(1024, 640);
    const g = ctx.createLinearGradient(0, 0, 1024, 640);
    g.addColorStop(0, item.bgA);
    g.addColorStop(1, item.bgB);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 640);

    // CAD grid hairlines
    ctx.strokeStyle = 'rgba(255, 253, 224, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 64; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 64; y < 640; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Schematic workflow nodes
    ctx.strokeStyle = item.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(84, 96, 856, 448);
    ctx.beginPath();
    ctx.moveTo(160, 320);
    ctx.lineTo(420, 320);
    ctx.lineTo(540, 240);
    ctx.lineTo(840, 240);
    ctx.moveTo(420, 320);
    ctx.lineTo(540, 400);
    ctx.lineTo(840, 400);
    ctx.stroke();

    for (const [nx, ny] of [
      [160, 320],
      [420, 320],
      [540, 240],
      [840, 240],
      [540, 400],
      [840, 400],
    ]) {
      ctx.fillStyle = '#121211';
      ctx.beginPath();
      ctx.arc(nx, ny, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = item.accent;
    ctx.font = '500 20px Inter, sans-serif';
    ctx.fillText(`CASE ${item.code} — PLACEHOLDER PREVIEW`, 112, 148);

    ctx.fillStyle = '#fffde0';
    ctx.font = '500 44px Inter, sans-serif';
    ctx.fillText(item.title, 112, 500);

    ctx.fillStyle = '#c0c0c0';
    ctx.font = '300 22px Inter, sans-serif';
    ctx.fillText(item.subtitle, 112, 534);

    const texture = new THREE.CanvasTexture(c);
    texture.needsUpdate = true;
    return {
      title: `${item.code} / ${item.title} — ${item.subtitle}`,
      subtitle: item.subtitle,
      dataUrl: c.toDataURL('image/webp', 0.86),
      texture,
    };
  });
}

export function createSpecsRobotTextures(): {
  front: THREE.CanvasTexture;
  back: THREE.CanvasTexture;
  fallbackDataUrl: string;
} {
  const drawPlate = (highlight: boolean): HTMLCanvasElement => {
    const [c, ctx] = makeCanvas(768, 576);
    ctx.clearRect(0, 0, 768, 576);

    ctx.save();
    ctx.translate(384, 300);
    // Abstract architectural systems torso / core silhouette
    ctx.strokeStyle = highlight ? '#fffde0' : 'rgba(255, 253, 224, 0.52)';
    ctx.fillStyle = highlight
      ? 'rgba(255, 253, 224, 0.16)'
      : 'rgba(255, 253, 224, 0.08)';
    ctx.lineWidth = highlight ? 2.5 : 1.5;

    for (let i = 0; i < 6; i++) {
      const r = 55 + i * 32;
      ctx.beginPath();
      ctx.ellipse(0, -10 + i * 8, r * 1.15, r * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (i === 1 || i === 3) ctx.fill();
    }

    // Precision crosshairs
    ctx.beginPath();
    ctx.moveTo(-240, 0);
    ctx.lineTo(240, 0);
    ctx.moveTo(0, -220);
    ctx.lineTo(0, 220);
    ctx.stroke();
    ctx.restore();
    return c;
  };

  const frontC = drawPlate(false);
  const backC = drawPlate(true);
  return {
    front: new THREE.CanvasTexture(frontC),
    back: new THREE.CanvasTexture(backC),
    fallbackDataUrl: frontC.toDataURL('image/png'),
  };
}

export function createCtaBackdropDataUrl(): string {
  const [c, ctx] = makeCanvas(1280, 720);
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, '#121211');
  g.addColorStop(0.45, '#2b241c');
  g.addColorStop(0.75, '#664e36');
  g.addColorStop(1, '#181818');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);

  // Rolling painterly hills
  ctx.fillStyle = 'rgba(24, 24, 24, 0.65)';
  ctx.beginPath();
  ctx.moveTo(0, 720);
  for (let x = 0; x <= 1280; x += 32) {
    const y = 460 + Math.sin(x * 0.006) * 55 + Math.cos(x * 0.013) * 24;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(1280, 720);
  ctx.closePath();
  ctx.fill();
  return c.toDataURL('image/webp', 0.85);
}
