// Shared helpers for the chemistry/biology explainers. Keeps each per-lab
// file focused on its own unique art and narration. All explainers in this
// family share the warm apothecary-journal aesthetic: cream paper, sepia
// line work, watercolor washes, hand-drawn glassware, serif captions.

export const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)))
export const lerp = (a, b, t) => a + (b - a) * t
export const ease = (t) => t * t * (3 - 2 * t)

export const C = {
  cream: '#f6efdc',
  paper: '#faf5e9',
  ink: '#2a2518',
  inkSoft: 'rgba(42, 37, 24, 0.68)',
  sage: '#5a7a3a',
  moss: '#3d5825',
  amber: '#c88a3a',
  rose: '#d26b7a',
  acid: '#b8d4e8',
  base: '#b8e8c8',
  salt: '#e8dcc0',
  violet: '#8a4a7a',
  gold: '#e8b05a',
  brown: '#8a5a2a',
}

export function hexToRgb(hex) {
  if (!hex || !hex.startsWith('#')) return null
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  }
}
export function hexToRgba(hex, a) {
  const p = hexToRgb(hex)
  if (!p) return hex
  return `rgba(${p.r},${p.g},${p.b},${a})`
}
export function blendColors(a, b, t) {
  const pa = hexToRgb(a)
  const pb = hexToRgb(b)
  if (!pa || !pb) return a
  return `rgb(${Math.round(lerp(pa.r, pb.r, t))}, ${Math.round(lerp(pa.g, pb.g, t))}, ${Math.round(lerp(pa.b, pb.b, t))})`
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)
  ctx.beginPath()
  ctx.moveTo(x + rad, y)
  ctx.arcTo(x + w, y, x + w, y + h, rad)
  ctx.arcTo(x + w, y + h, x, y + h, rad)
  ctx.arcTo(x, y + h, x, y, rad)
  ctx.arcTo(x, y, x + w, y, rad)
  ctx.closePath()
}

// Radial watercolor wash — soft center, fades to transparent.
export function wash(ctx, cx, cy, radius, color, alpha = 0.3) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
  g.addColorStop(0, hexToRgba(color, alpha))
  g.addColorStop(1, hexToRgba(color, 0))
  ctx.save()
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

// Cream paper canvas with a sepia caption and a thin sage frame.
export function drawCanvas(ctx, vp, label) {
  ctx.save()
  ctx.fillStyle = C.cream
  ctx.fillRect(vp.padL, vp.padT, vp.plotW, vp.plotH)
  // faint paper speckle
  ctx.fillStyle = 'rgba(100, 80, 40, 0.025)'
  for (let i = 0; i < 80; i += 1) {
    const x = vp.padL + Math.random() * vp.plotW
    const y = vp.padT + Math.random() * vp.plotH
    ctx.beginPath()
    ctx.arc(x, y, 0.6, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.strokeStyle = 'rgba(90, 122, 58, 0.25)'
  ctx.lineWidth = 1
  ctx.strokeRect(vp.padL + 0.5, vp.padT + 0.5, vp.plotW - 1, vp.plotH - 1)
  ctx.fillStyle = C.inkSoft
  ctx.font = '600 13px "DM Serif Display", Georgia, serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText(label, vp.padL + 14, vp.padT + 12)
  ctx.restore()
}

// Hand-sketched speech bubble, sepia on cream.
export function callout(ctx, px, py, lines, { color = C.ink, accent = C.sage, align = 'left', alpha = 1 } = {}) {
  if (alpha <= 0.01) return
  const rows = Array.isArray(lines) ? lines : [lines]
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.font = '500 13px "DM Sans", system-ui, sans-serif'
  const w = Math.max(...rows.map((r) => ctx.measureText(r).width)) + 24
  const h = rows.length * 18 + 16
  const x = align === 'right' ? px - w : px
  ctx.fillStyle = C.paper
  ctx.strokeStyle = accent
  ctx.lineWidth = 1.4
  const r = 10
  roundRectPath(ctx, x, py, w, h, r)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = color
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  rows.forEach((row, i) => ctx.fillText(row, x + 12, py + 9 + i * 18))
  ctx.restore()
}

// Erlenmeyer flask with liquid up to `level` (0..1).
export function drawFlask(ctx, cx, cy, size, level, liquidColor, { showMolecules = 0, moleculePhase = 0, label = null } = {}) {
  const w = size
  const h = size * 1.25
  const neckW = w * 0.28
  const neckH = h * 0.28
  const bodyTop = cy - h / 2 + neckH
  const bodyBottom = cy + h / 2

  ctx.save()
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 2.2
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(cx - neckW / 2, cy - h / 2)
  ctx.lineTo(cx - neckW / 2, bodyTop)
  ctx.lineTo(cx - w / 2, bodyBottom - 6)
  ctx.quadraticCurveTo(cx, bodyBottom + 10, cx + w / 2, bodyBottom - 6)
  ctx.lineTo(cx + neckW / 2, bodyTop)
  ctx.lineTo(cx + neckW / 2, cy - h / 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(cx - neckW / 2 - 4, cy - h / 2)
  ctx.lineTo(cx + neckW / 2 + 4, cy - h / 2)
  ctx.stroke()

  if (level > 0.02) {
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(cx - neckW / 2 + 1, bodyTop + 1)
    ctx.lineTo(cx - w / 2 + 2, bodyBottom - 8)
    ctx.quadraticCurveTo(cx, bodyBottom + 7, cx + w / 2 - 2, bodyBottom - 8)
    ctx.lineTo(cx + neckW / 2 - 1, bodyTop + 1)
    ctx.closePath()
    ctx.clip()
    const liquidTop = lerp(bodyBottom, bodyTop, level)
    ctx.fillStyle = liquidColor
    ctx.fillRect(cx - w, liquidTop, w * 2, h)
    ctx.strokeStyle = 'rgba(42,37,24,0.25)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(cx - w / 2, liquidTop)
    ctx.quadraticCurveTo(cx, liquidTop - 3, cx + w / 2, liquidTop)
    ctx.stroke()
    for (let i = 0; i < showMolecules; i += 1) {
      const a = (i / Math.max(1, showMolecules)) * Math.PI * 2 + moleculePhase
      const r = (w * 0.18) + Math.sin(moleculePhase * 1.4 + i) * 6
      const mx = cx + Math.cos(a) * r
      const my = (liquidTop + bodyBottom) / 2 + Math.sin(a) * r * 0.4
      ctx.fillStyle = 'rgba(42,37,24,0.3)'
      ctx.beginPath()
      ctx.arc(mx, my, 2, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }
  if (label) {
    ctx.font = '600 11px "DM Mono", monospace'
    ctx.fillStyle = C.ink
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, cx, bodyTop + (bodyBottom - bodyTop) / 2 + h * 0.3)
  }
  ctx.restore()
}

// Simple squat beaker (wider than tall) with a spout.
export function drawBeaker(ctx, cx, cy, size, level, liquidColor, { label = null } = {}) {
  const w = size
  const h = size * 0.82
  const top = cy - h / 2
  const bottom = cy + h / 2

  ctx.save()
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 2.2
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  // left wall with small spout
  ctx.beginPath()
  ctx.moveTo(cx - w / 2 - 6, top - 2)
  ctx.lineTo(cx - w / 2, top + 4)
  ctx.lineTo(cx - w / 2, bottom - 4)
  ctx.quadraticCurveTo(cx - w / 2, bottom + 4, cx - w / 2 + 6, bottom + 4)
  ctx.lineTo(cx + w / 2 - 6, bottom + 4)
  ctx.quadraticCurveTo(cx + w / 2, bottom + 4, cx + w / 2, bottom - 4)
  ctx.lineTo(cx + w / 2, top + 4)
  ctx.lineTo(cx + w / 2 + 6, top - 2)
  ctx.stroke()

  if (level > 0.02) {
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(cx - w / 2 + 2, top + 5)
    ctx.lineTo(cx - w / 2 + 2, bottom - 4)
    ctx.quadraticCurveTo(cx - w / 2 + 2, bottom + 2, cx - w / 2 + 7, bottom + 2)
    ctx.lineTo(cx + w / 2 - 7, bottom + 2)
    ctx.quadraticCurveTo(cx + w / 2 - 2, bottom + 2, cx + w / 2 - 2, bottom - 4)
    ctx.lineTo(cx + w / 2 - 2, top + 5)
    ctx.closePath()
    ctx.clip()
    const liquidTop = lerp(bottom - 2, top + 8, level)
    ctx.fillStyle = liquidColor
    ctx.fillRect(cx - w, liquidTop, w * 2, h)
    ctx.strokeStyle = 'rgba(42,37,24,0.25)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(cx - w / 2, liquidTop)
    ctx.quadraticCurveTo(cx, liquidTop - 3, cx + w / 2, liquidTop)
    ctx.stroke()
    ctx.restore()
  }
  if (label) {
    ctx.font = '600 11px "DM Mono", monospace'
    ctx.fillStyle = C.ink
    ctx.textAlign = 'center'
    ctx.fillText(label, cx, bottom + 18)
  }
  ctx.restore()
}

// Labeled molecule: colored circle with a text label inside.
export function drawMolecule(ctx, x, y, label, color, { radius = 13 } = {}) {
  ctx.save()
  wash(ctx, x, y, radius * 2.4, color, 0.25)
  ctx.fillStyle = color
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = C.ink
  ctx.font = '700 11px "DM Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, x, y)
  ctx.restore()
}

// A small bubble rising on a sine path, for effervescence effects.
export function drawBubble(ctx, x, y, r, alpha = 0.6) {
  ctx.save()
  ctx.strokeStyle = `rgba(42,37,24,${alpha * 0.7})`
  ctx.fillStyle = `rgba(255,255,255,${alpha * 0.5})`
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}
