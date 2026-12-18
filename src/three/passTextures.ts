import * as THREE from "three";
import type { PortfolioProfile } from "../config/profile";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  ctx.fillStyle = color;
  const pattern = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 2, 2, 1, 3, 1, 2];
  const totalUnits = pattern.reduce((a, b) => a + b + 1, 0);
  const unit = w / totalUnits;
  let cursor = x;
  for (let i = 0; i < pattern.length; i++) {
    const barW = pattern[i] * unit;
    ctx.fillRect(cursor, y, barW, h);
    cursor += barW + unit * (i % 2 === 0 ? 1.15 : 0.85);
  }
}

export function createPassFrontTexture(
  profile: PortfolioProfile,
  portraitImage?: HTMLImageElement | null,
): THREE.CanvasTexture {
  const width = 1024;
  const height = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  // Smoked translucent acrylic dark base
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#0b0e0a");
  bgGrad.addColorStop(0.5, "#10160f");
  bgGrad.addColorStop(1, "#070907");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle green/lime rim glow behind card portrait
  const rimGrad = ctx.createRadialGradient(
    width * 0.72,
    height * 0.42,
    40,
    width * 0.56,
    height * 0.45,
    560,
  );
  rimGrad.addColorStop(0, "rgba(216, 255, 63, 0.34)");
  rimGrad.addColorStop(0.45, "rgba(122, 180, 35, 0.14)");
  rimGrad.addColorStop(1, "rgba(7, 9, 7, 0)");
  ctx.fillStyle = rimGrad;
  ctx.fillRect(0, 0, width, height);

  // Fine architectural grid
  ctx.strokeStyle = "rgba(216, 255, 63, 0.055)";
  ctx.lineWidth = 1.5;
  for (let gx = 64; gx < width; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let gy = 64; gy < height; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }

  // Diagonal acrylic specular sheen
  const sheenGrad = ctx.createLinearGradient(0, 0, width, height * 0.85);
  sheenGrad.addColorStop(0.28, "rgba(255,255,255,0)");
  sheenGrad.addColorStop(0.45, "rgba(255,255,255,0.09)");
  sheenGrad.addColorStop(0.52, "rgba(216,255,63,0.08)");
  sheenGrad.addColorStop(0.66, "rgba(255,255,255,0)");
  ctx.fillStyle = sheenGrad;
  ctx.fillRect(0, 0, width, height);

  // Top header row (clear of punch-hole slot at center top)
  ctx.fillStyle = "rgba(243, 243, 239, 0.82)";
  ctx.font = '600 28px "JetBrains Mono", monospace';
  ctx.fillText(profile.displayName.toUpperCase(), 74, 140);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(216, 255, 63, 0.88)";
  ctx.fillText(profile.edition, width - 74, 140);
  ctx.textAlign = "left";

  // Center portrait container
  const frameX = 112;
  const frameY = 235;
  const frameW = width - 224;
  const frameH = 620;

  ctx.save();
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.clip();

  const portBg = ctx.createLinearGradient(frameX, frameY, frameX + frameW, frameY + frameH);
  portBg.addColorStop(0, "#0b1109");
  portBg.addColorStop(1, "#162411");
  ctx.fillStyle = portBg;
  ctx.fillRect(frameX, frameY, frameW, frameH);

  if (portraitImage) {
    const scale = Math.max(frameW / portraitImage.width, frameH / portraitImage.height);
    const dw = portraitImage.width * scale;
    const dh = portraitImage.height * scale;
    ctx.drawImage(
      portraitImage,
      frameX + (frameW - dw) / 2,
      frameY + (frameH - dh) * 0.22,
      dw,
      dh,
    );
    ctx.fillStyle = "rgba(180, 255, 45, 0.1)";
    ctx.fillRect(frameX, frameY, frameW, frameH);
  } else {
    // Crisp editorial 3D wireframe / aperture emblem + stylized silhouette
    const cx = frameX + frameW / 2;
    const cy = frameY + frameH / 2 - 10;

    const halo = ctx.createRadialGradient(cx + 80, cy - 30, 30, cx, cy, 340);
    halo.addColorStop(0, "rgba(216, 255, 63, 0.45)");
    halo.addColorStop(0.5, "rgba(120, 190, 35, 0.14)");
    halo.addColorStop(1, "rgba(10, 14, 10, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(frameX, frameY, frameW, frameH);

    // Concentric orbital rings
    ctx.strokeStyle = "rgba(216, 255, 63, 0.32)";
    ctx.lineWidth = 2;
    [120, 190, 260].forEach((radius, idx) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius, radius * (0.42 + idx * 0.18), -0.35 + idx * 0.25, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Stylized silhouette bust with lime rim light
    ctx.fillStyle = "#0b0e0a";
    ctx.beginPath();
    ctx.arc(cx, cy - 55, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 175, frameY + frameH);
    ctx.quadraticCurveTo(cx - 165, cy + 75, cx, cy + 68);
    ctx.quadraticCurveTo(cx + 165, cy + 75, cx + 175, frameY + frameH);
    ctx.closePath();
    ctx.fill();

    // Rim-lit highlight edge on right side of silhouette
    ctx.strokeStyle = "rgba(216, 255, 63, 0.72)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy - 55, 92, -Math.PI * 0.42, Math.PI * 0.28);
    ctx.stroke();

    // Subtle geometric badge monogram in center
    ctx.fillStyle = "rgba(243, 243, 239, 0.9)";
    ctx.font = '800 58px "Barlow Condensed", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(profile.initials, cx, cy - 34);
    ctx.textAlign = "left";
  }

  // Bottom vignette inside portrait frame
  const vignette = ctx.createLinearGradient(0, frameY + frameH * 0.55, 0, frameY + frameH);
  vignette.addColorStop(0, "rgba(8, 10, 8, 0)");
  vignette.addColorStop(1, "rgba(8, 10, 8, 0.85)");
  ctx.fillStyle = vignette;
  ctx.fillRect(frameX, frameY, frameW, frameH);
  ctx.restore();

  // Portrait frame border
  ctx.strokeStyle = "rgba(216, 255, 63, 0.28)";
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.stroke();

  // Name & role section
  ctx.fillStyle = "#f3f3ef";
  ctx.font = '700 62px "Inter", sans-serif';
  ctx.fillText(profile.displayName.toUpperCase(), 74, 965, width - 148);

  ctx.fillStyle = "rgba(243, 243, 239, 0.84)";
  ctx.font = '500 32px "Inter", sans-serif';
  ctx.fillText(profile.role, 74, 1020, width - 148);

  ctx.fillStyle = "rgba(216, 255, 63, 0.82)";
  ctx.font = '500 24px "JetBrains Mono", monospace';
  ctx.fillText(profile.stackSummary, 74, 1066, width - 148);

  // Lime divider bar
  ctx.fillStyle = "#d8ff3f";
  ctx.fillRect(74, 1098, width - 148, 4);

  // Bottom metadata + barcode
  ctx.fillStyle = "rgba(243, 243, 239, 0.56)";
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText(profile.passId, 74, 1170);
  ctx.fillStyle = "rgba(216, 255, 63, 0.9)";
  ctx.fillText(profile.footerBuildLabel, 74, 1218);

  drawBarcode(ctx, width - 350, 1142, 276, 86, "rgba(243, 243, 239, 0.78)");

  // Outer card hairline border
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 14, 14, width - 28, height - 28, 52);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createPassBackTexture(profile: PortfolioProfile): THREE.CanvasTexture {
  const width = 1024;
  const height = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  // Solid electric lime pass back
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#e2ff59");
  bg.addColorStop(0.55, "#d8ff3f");
  bg.addColorStop(1, "#c7f22e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle paper/matte micro-grid
  ctx.strokeStyle = "rgba(9, 10, 7, 0.06)";
  ctx.lineWidth = 1.5;
  for (let gx = 64; gx < width; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }

  // Top corner serial tags (away from slot)
  ctx.fillStyle = "rgba(9, 10, 7, 0.78)";
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText(profile.displayName.toUpperCase(), 74, 130);

  ctx.textAlign = "right";
  ctx.fillText(profile.edition, width - 74, 130);
  ctx.textAlign = "left";

  ctx.fillStyle = "rgba(9, 10, 7, 0.72)";
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText(profile.backPassId, 74, 178);

  // Stacked monumental condensed headline
  ctx.fillStyle = "#090a07";
  ctx.font = '800 176px "Barlow Condensed", sans-serif';
  ctx.fillText(profile.backHeadingTop, 68, 372, width - 136);
  ctx.fillText(profile.backHeadingBottom, 68, 540, width - 136);

  // Thin horizontal divider
  ctx.fillStyle = "rgba(9, 10, 7, 0.25)";
  ctx.fillRect(74, 608, width - 148, 3);

  // Access checklist
  const startY = 696;
  const rowGap = 68;
  profile.accessZones.slice(0, 6).forEach((zone, index) => {
    const y = startY + index * rowGap;
    ctx.fillStyle = "#090a07";
    ctx.fillRect(74, y - 30, 34, 34);
    ctx.strokeStyle = "#d8ff3f";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(82, y - 13);
    ctx.lineTo(89, y - 5);
    ctx.lineTo(101, y - 22);
    ctx.stroke();

    ctx.fillStyle = "#090a07";
    ctx.font = '600 28px "JetBrains Mono", monospace';
    ctx.fillText(zone.toUpperCase(), 128, y - 3, width - 202);
  });

  // Bottom left metadata
  ctx.fillStyle = "rgba(9, 10, 7, 0.78)";
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText(profile.displayName.toUpperCase(), 74, height - 180);
  ctx.fillText(profile.footerBuildLabel, 74, height - 140);
  ctx.fillText(profile.backFooterTag, 74, height - 96);

  // Outer card border
  ctx.strokeStyle = "rgba(9, 10, 7, 0.2)";
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 14, 14, width - 28, height - 28, 52);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createStrapTexture(profile: PortfolioProfile): THREE.CanvasTexture {
  const width = 256;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#d8ff3f";
  ctx.fillRect(0, 0, width, height);

  // Woven nylon ribbing lines
  ctx.strokeStyle = "rgba(9, 10, 7, 0.09)";
  ctx.lineWidth = 2;
  for (let y = 0; y < height; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Edge stitching
  ctx.strokeStyle = "rgba(9, 10, 7, 0.22)";
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(18, height);
  ctx.moveTo(width - 18, 0);
  ctx.lineTo(width - 18, height);
  ctx.stroke();
  ctx.setLineDash([]);

  // Vertical repeating printed text along strap
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#090a07";
  ctx.font = '700 44px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const label = `${profile.strapText}${profile.strapText}`;
  ctx.fillText(label, 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2.2);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
