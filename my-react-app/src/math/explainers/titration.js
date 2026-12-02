// The animated explainer for acid-base titration.
//
// Styled like an apothecary journal page: warm cream canvas, sepia line work,
// watercolor washes of color. Hand-drawn glassware (burette, flask, beaker)
// with intentionally imperfect curves so the whole thing feels crafted rather
// than CAD'd. Narration walks a student through the question (what is the
// unknown concentration?), the chemistry (neutralization), the apparatus,
// the dropwise titration, the endpoint flash, and the final calculation.

const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)))
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => t * t * (3 - 2 * t)

// Apothecary palette: warm cream paper, sepia ink, sage and amber accents,
// plus the two "state" colors the indicator swings between (rose pink in acid,
// clear-with-a-hint-of-blush at the endpoint).
const C = {
  cream: '#f6efdc',
  paper: '#faf5e9',
  ink: '#2a2518',
  inkSoft: 'rgba(42, 37, 24, 0.68)',
  sage: '#5a7a3a',
  amber: '#c88a3a',
  rose: '#d26b7a',          // phenolphthalein-in-acid pink
  clear: 'rgba(240, 232, 215, 0.35)',
  acid: '#b8d4e8',          // pale blue — HCl in flask (before indicator)
  base: '#b8e8c8',          // pale green — NaOH in burette
  salt: '#e8dcc0',
}

// A gentle jitter so drawn lines look hand-made rather than pristine.
const wobble = (seed, amp = 0.5) => (Math.sin(seed * 12.9898) * 43758.5453 % 1) * amp

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)
  ctx.beginPath()
  ctx.moveTo(x + rad, y)
  ctx.arcTo(x + w, y, x + w, y + h, rad)
  ctx.arcTo(x + w, y + h, x, y + h, rad)
  ctx.arcTo(x, y + h, x, y, rad)
  ctx.arcTo(x, y, x + w, y, rad)
  ctx.closePath()
}

// A watercolor wash behind an object -- soft radial, fades to transparent.
function wash(ctx, cx, cy, radius, color, alpha = 0.3) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
  const base = color.startsWith('#') ? hexToRgba(color, alpha) : color
  g.addColorStop(0, base)
  g.addColorStop(1, hexToRgba(color, 0))
  ctx.save()
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function hexToRgba(hex, a) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${a})`
}

// Warm-cream canvas with a sepia caption. Replaces the dark-navy stage used by
// the physics explainers so the whole thing matches the new site aesthetic.
function drawCanvas(ctx, vp, label) {
  ctx.save()
  // paper
  ctx.fillStyle = C.cream
  ctx.fillRect(vp.padL, vp.padT, vp.plotW, vp.plotH)
  // subtle texture — faint speckle so it doesn't look like flat Illustrator
  ctx.fillStyle = 'rgba(100, 80, 40, 0.025)'
  for (let i = 0; i < 80; i += 1) {
    const x = vp.padL + Math.random() * vp.plotW
    const y = vp.padT + Math.random() * vp.plotH
    ctx.beginPath()
    ctx.arc(x, y, 0.6, 0, Math.PI * 2)
    ctx.fill()
  }
  // thin frame
  ctx.strokeStyle = 'rgba(90, 122, 58, 0.25)'
  ctx.lineWidth = 1
  ctx.strokeRect(vp.padL + 0.5, vp.padT + 0.5, vp.plotW - 1, vp.plotH - 1)
  // caption
  ctx.fillStyle = C.inkSoft
  ctx.font = '600 13px "DM Serif Display", Georgia, serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText(label, vp.padL + 14, vp.padT + 12)
  ctx.restore()
}

// Hand-sketched speech bubble, sepia on cream.
function callout(ctx, px, py, lines, { color = C.ink, accent = C.sage, align = 'left', alpha = 1 } = {}) {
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
  ctx.beginPath()
  ctx.moveTo(x + r, py)
  ctx.arcTo(x + w, py, x + w, py + h, r)
  ctx.arcTo(x + w, py + h, x, py + h, r)
  ctx.arcTo(x, py + h, x, py, r)
  ctx.arcTo(x, py, x + w, py, r)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = color
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  rows.forEach((row, i) => ctx.fillText(row, x + 12, py + 9 + i * 18))
  ctx.restore()
}

// A hand-drawn Erlenmeyer flask, filled with liquid up to `level` (0..1).
// The liquid color morphs smoothly between acid-blue, rose (indicator active)
// and salt-clear via a mix fraction `mixColor` + `targetColor` arguments.
function drawFlask(ctx, cx, cy, size, level, liquidColor, { showMolecules = 0, moleculePhase = 0 } = {}) {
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

  // neck
  ctx.beginPath()
  ctx.moveTo(cx - neckW / 2, cy - h / 2)
  ctx.lineTo(cx - neckW / 2, bodyTop)
  // slope out to body
  ctx.lineTo(cx - w / 2, bodyBottom - 6)
  // bottom arc (hand-drawn, not perfect)
  ctx.quadraticCurveTo(cx, bodyBottom + 10, cx + w / 2, bodyBottom - 6)
  ctx.lineTo(cx + neckW / 2, bodyTop)
  ctx.lineTo(cx + neckW / 2, cy - h / 2)
  ctx.stroke()

  // mouth rim
  ctx.beginPath()
  ctx.moveTo(cx - neckW / 2 - 4, cy - h / 2)
  ctx.lineTo(cx + neckW / 2 + 4, cy - h / 2)
  ctx.stroke()

  // liquid
  if (level > 0.02) {
    ctx.save()
    // clip to flask body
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
    // meniscus — slight curve
    ctx.strokeStyle = 'rgba(42,37,24,0.25)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(cx - w / 2, liquidTop)
    ctx.quadraticCurveTo(cx, liquidTop - 3, cx + w / 2, liquidTop)
    ctx.stroke()
    // floating molecules (indicator / ions)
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

  // soft label strip around the neck
  ctx.strokeStyle = 'rgba(90,122,58,0.4)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(cx - neckW / 2, bodyTop - 4)
  ctx.lineTo(cx + neckW / 2, bodyTop - 4)
  ctx.stroke()
  ctx.restore()
}

// A hand-drawn burette with a scale and a stopcock, holding liquid at `level`.
function drawBurette(ctx, cx, cy, h, level, liquidColor, { dropY = null, deliveredLabel = null } = {}) {
  const w = 20
  const top = cy - h / 2
  const bottom = cy + h / 2
  const stopcockY = bottom - 12
  const tipY = bottom + 18

  ctx.save()
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  // body (tall rectangle)
  ctx.beginPath()
  ctx.moveTo(cx - w / 2, top)
  ctx.lineTo(cx - w / 2, stopcockY)
  ctx.moveTo(cx + w / 2, top)
  ctx.lineTo(cx + w / 2, stopcockY)
  ctx.stroke()

  // top rim
  ctx.beginPath()
  ctx.moveTo(cx - w / 2 - 3, top)
  ctx.lineTo(cx + w / 2 + 3, top)
  ctx.stroke()

  // scale ticks (every 5mL)
  ctx.strokeStyle = C.inkSoft
  ctx.lineWidth = 1
  ctx.font = '400 9px "DM Mono", monospace'
  ctx.fillStyle = C.inkSoft
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  for (let i = 0; i <= 10; i += 1) {
    const y = lerp(top + 6, stopcockY - 6, i / 10)
    const tickLen = i % 2 === 0 ? 8 : 5
    ctx.beginPath()
    ctx.moveTo(cx + w / 2 - tickLen, y)
    ctx.lineTo(cx + w / 2, y)
    ctx.stroke()
    if (i % 2 === 0) ctx.fillText(`${i * 5}`, cx + w / 2 + 3, y)
  }

  // liquid
  if (level > 0.02) {
    ctx.save()
    const liqTop = lerp(stopcockY - 6, top + 8, level)
    ctx.fillStyle = liquidColor
    ctx.fillRect(cx - w / 2 + 2, liqTop, w - 4, stopcockY - 6 - liqTop)
    ctx.strokeStyle = 'rgba(42,37,24,0.25)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(cx - w / 2 + 2, liqTop)
    ctx.quadraticCurveTo(cx, liqTop - 2, cx + w / 2 - 2, liqTop)
    ctx.stroke()
    ctx.restore()
  }

  // stopcock (small knob)
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(cx - w / 2 - 6, stopcockY)
  ctx.lineTo(cx + w / 2 + 6, stopcockY)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(cx, stopcockY, 4, 0, Math.PI * 2)
  ctx.stroke()

  // tip
  ctx.beginPath()
  ctx.moveTo(cx - 4, stopcockY + 3)
  ctx.lineTo(cx - 1.5, tipY)
  ctx.lineTo(cx + 1.5, tipY)
  ctx.lineTo(cx + 4, stopcockY + 3)
  ctx.stroke()

  // falling drop
  if (dropY !== null && dropY > tipY) {
    ctx.fillStyle = liquidColor
    ctx.beginPath()
    ctx.ellipse(cx, dropY, 3, 4.5, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  // delivered label floating next to tip
  if (deliveredLabel) {
    ctx.font = '600 12px "DM Mono", monospace'
    ctx.fillStyle = C.sage
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(deliveredLabel, cx + 18, stopcockY + 4)
  }
  ctx.restore()
}

// A small floating molecule — a labeled circle, used for H+/OH-/H2O/Na+/Cl-
function drawMolecule(ctx, x, y, label, color, { radius = 13 } = {}) {
  ctx.save()
  // soft wash behind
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

// --- Scenes -----------------------------------------------------------------

const scenes = [
  {
    id: 'question',
    title: 'The unknown bottle',
    duration: 20000,
    narration:
      "Here is the question every chemist has had to answer at some point. In one bottle, we have an acid — hydrochloric acid, say, splashed over from a reaction in the next room, and nobody remembers how concentrated it was. In the other bottle, we have a base of known strength. We cannot taste it, we cannot smell it carefully. So how do we find out, with just glassware and a clever drop-by-drop procedure, exactly how much acid is in there?",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'two bottles — one known, one not')
      // left bottle (acid, unknown) + question mark bloom
      const leftX = vp.padL + w * 0.33
      const rightX = vp.padL + w * 0.63
      const cy = vp.padT + h * 0.52
      wash(ctx, leftX, cy, 90, C.acid, 0.35)
      drawFlask(ctx, leftX, cy, 70, 0.75, C.acid, { showMolecules: 6, moleculePhase: t * 2 })
      const qAlpha = seg(t, 0.15, 0.5)
      ctx.save()
      ctx.globalAlpha = qAlpha
      ctx.font = `700 ${34 + ease(seg(t, 0.15, 0.6)) * 18}px "DM Serif Display", Georgia, serif`
      ctx.fillStyle = C.amber
      ctx.textAlign = 'center'
      ctx.fillText('?', leftX, cy - 60)
      ctx.restore()
      callout(ctx, leftX - 60, cy + 70, ['acid — concentration', 'unknown'], { alpha: seg(t, 0.35, 0.7) })
      // right bottle (base, known)
      wash(ctx, rightX, cy, 90, C.base, 0.35)
      drawFlask(ctx, rightX, cy, 70, 0.75, C.base, { showMolecules: 6, moleculePhase: t * 2 + 1 })
      ctx.save()
      ctx.font = '700 22px "DM Serif Display", Georgia, serif'
      ctx.fillStyle = C.sage
      ctx.textAlign = 'center'
      ctx.fillText('0.10 M', rightX, cy - 60)
      ctx.restore()
      callout(ctx, rightX + 18, cy + 70, ['base — concentration', 'KNOWN'], { alpha: seg(t, 0.4, 0.75) })
    },
  },

  {
    id: 'neutralization',
    title: 'Acids and bases cancel each other out',
    duration: 24000,
    narration:
      "The trick is a reaction called neutralization. An acid, by definition, carries extra hydrogen ions — the little H plus that gives sour taste and corrosive bite. A base carries extra hydroxide ions — OH minus — which eagerly grabs any passing H plus. Put them together and they lock into a molecule of plain water, with whatever other ions were tagging along just floating off as a dissolved salt. H plus plus OH minus goes to H-2-O. That is the whole chemistry. No fireworks, no color change on its own — just water, politely formed.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'H⁺ + OH⁻  →  H₂O')
      const cy = vp.padT + h * 0.52
      // phase 1: H+ on left, OH- on right, drifting
      // phase 2: they collide at center → H2O molecule appears
      const phase = seg(t, 0.15, 0.6)
      const hX = lerp(vp.padL + w * 0.2, vp.padL + w * 0.42, ease(phase))
      const ohX = lerp(vp.padL + w * 0.8, vp.padL + w * 0.58, ease(phase))
      const fadeOut = 1 - seg(t, 0.6, 0.75)

      drawMolecule(ctx, hX, cy, 'H⁺', C.rose, { radius: 18 })
      drawMolecule(ctx, ohX, cy, 'OH⁻', C.base, { radius: 18 })

      // combined water molecule emerges
      const waterAlpha = seg(t, 0.6, 0.85)
      if (waterAlpha > 0.01) {
        ctx.save()
        ctx.globalAlpha = waterAlpha
        drawMolecule(ctx, vp.padL + w * 0.5, cy, 'H₂O', C.acid, { radius: 24 })
        ctx.restore()
      }

      // arrow between
      if (phase > 0.3 && fadeOut > 0.1) {
        ctx.save()
        ctx.globalAlpha = fadeOut
        ctx.strokeStyle = C.sage
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(hX + 22, cy)
        ctx.lineTo(ohX - 22, cy)
        ctx.stroke()
        ctx.restore()
      }

      callout(ctx, vp.padL + w * 0.3, vp.padT + h * 0.78, ['opposite ions snap together', 'into water — neutralization'], {
        alpha: seg(t, 0.7, 1),
      })
    },
  },

  {
    id: 'apparatus',
    title: 'The setup — burette above, flask below',
    duration: 22000,
    narration:
      "So here is the plan. We put a measured volume of the unknown acid in a flask below, and we put the known base in a burette above — a long, thin, graduated tube with a stopcock at the bottom that lets us release liquid one drop at a time. Then we add a tiny bit of indicator to the flask. An indicator is a molecule that is pink in acid and colorless in base, so the flask starts rose-pink. The moment every H plus in the flask has been neutralized, the pink vanishes — and that is the signal we are waiting for.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'burette (base) over flask (acid + indicator)')
      const cx = vp.padL + w * 0.5
      const buretteCy = vp.padT + h * 0.3
      const buretteH = h * 0.42
      const flaskCy = vp.padT + h * 0.72
      // appear order: flask, then burette, then indicator wash
      const flaskAppear = ease(seg(t, 0, 0.3))
      const buretteAppear = ease(seg(t, 0.3, 0.55))
      const indicatorAppear = ease(seg(t, 0.55, 0.85))

      ctx.save()
      ctx.globalAlpha = flaskAppear
      // indicator makes flask go pink gradually
      const flaskColor = indicatorAppear > 0
        ? blendColors(C.acid, C.rose, indicatorAppear * 0.85)
        : C.acid
      drawFlask(ctx, cx, flaskCy, 80, 0.7, flaskColor, { showMolecules: 8, moleculePhase: t * 2 })
      ctx.restore()

      ctx.save()
      ctx.globalAlpha = buretteAppear
      drawBurette(ctx, cx, buretteCy, buretteH, 0.75, C.base)
      ctx.restore()

      callout(ctx, vp.padL + w * 0.65, buretteCy - 30, ['burette: known base', '0.10 M NaOH'], {
        alpha: seg(t, 0.45, 0.75),
      })
      callout(ctx, vp.padL + w * 0.05, flaskCy + 10, ['flask: unknown acid', '+ pink indicator'], {
        alpha: seg(t, 0.7, 1),
      })
    },
  },

  {
    id: 'titrate',
    title: 'Drop by drop',
    duration: 28000,
    narration:
      "Now we open the stopcock, just a crack. Drops begin to fall — one every second or two — and each one carries a few hydroxide ions into the flask. Down there, they instantly find a partner H plus and lock into water. The flask stays pink because there is still plenty of extra acid left. Twenty milliliters in, still pink. Twenty-five, still pink. The volume delivered creeps up on the burette, and the indicator holds its color, telling us: more acid still here, keep going.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'titrating — flask still pink, acid still in excess')
      const cx = vp.padL + w * 0.5
      const buretteCy = vp.padT + h * 0.3
      const buretteH = h * 0.42
      const flaskCy = vp.padT + h * 0.72

      // burette level drops from 0.75 → 0.4 over the scene, delivered mL rises
      const level = lerp(0.75, 0.42, ease(t))
      const delivered = (lerp(0, 24.6, ease(t))).toFixed(1)

      // drop cycle: every ~1.5s a drop falls from the tip
      const dropPhase = (t * 10) % 1
      const dropY = dropPhase < 0.5
        ? lerp(buretteCy + buretteH / 2 + 18, flaskCy - 40, dropPhase * 2)
        : null

      drawBurette(ctx, cx, buretteCy, buretteH, level, C.base, {
        dropY,
        deliveredLabel: `${delivered} mL`,
      })

      // flask stays pink the whole time
      drawFlask(ctx, cx, flaskCy, 80, 0.72, C.rose, { showMolecules: 10, moleculePhase: t * 2.5 })
      // soft sage splash on each drop landing
      if (dropPhase > 0.45 && dropPhase < 0.52) {
        wash(ctx, cx, flaskCy - 24, 18, C.sage, 0.35)
      }

      callout(ctx, vp.padL + w * 0.63, buretteCy + buretteH / 2 + 30, [`${delivered} mL delivered`], {
        accent: C.amber,
        alpha: seg(t, 0.1, 1),
      })
      callout(ctx, vp.padL + w * 0.07, flaskCy, ['still pink', '→ acid still in excess'], {
        accent: C.rose,
        alpha: seg(t, 0.2, 1),
      })
    },
  },

  {
    id: 'endpoint',
    title: 'The endpoint — one drop too many',
    duration: 24000,
    narration:
      "And then it happens. One more drop. Suddenly, where a moment ago we had a flask of rose-pink liquid, now we have one that is barely tinted at all — a whisper of color on the edge, a clear swirl in the middle. The pink vanished because that one last drop finally supplied the last hydroxide ion needed to react with the last hydrogen ion. Every H plus from the acid has found a partner. We call this the endpoint, and we write down the volume delivered — twenty-five point zero milliliters — to the exact drop.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'the pink vanishes — ENDPOINT')
      const cx = vp.padL + w * 0.5
      const buretteCy = vp.padT + h * 0.3
      const buretteH = h * 0.42
      const flaskCy = vp.padT + h * 0.72

      // drop falls, THEN pink → clear
      const dropFalling = seg(t, 0.1, 0.35)
      const dropY = dropFalling < 1
        ? lerp(buretteCy + buretteH / 2 + 18, flaskCy - 40, dropFalling)
        : null
      const flashBurst = seg(t, 0.35, 0.5)
      const colorMorph = ease(seg(t, 0.35, 0.65))
      const flaskColor = blendColors(C.rose, C.clear, colorMorph)

      drawBurette(ctx, cx, buretteCy, buretteH, 0.4, C.base, {
        dropY,
        deliveredLabel: '25.0 mL',
      })
      drawFlask(ctx, cx, flaskCy, 80, 0.74, flaskColor, { showMolecules: 10, moleculePhase: t * 2 })

      // the "flash" moment — a radial halo
      if (flashBurst > 0.01 && flashBurst < 0.98) {
        const alpha = Math.sin(flashBurst * Math.PI) * 0.65
        ctx.save()
        ctx.globalAlpha = alpha
        wash(ctx, cx, flaskCy, 150, C.amber, 0.45)
        ctx.restore()
      }

      // big label when morph complete
      callout(ctx, vp.padL + w * 0.07, flaskCy, ['moles of acid =', 'moles of base', '→ ENDPOINT'], {
        accent: C.amber,
        color: C.ink,
        alpha: seg(t, 0.55, 0.9),
      })
      callout(ctx, vp.padL + w * 0.65, buretteCy + buretteH / 2 + 30, ['V_base = 25.0 mL'], {
        accent: C.sage,
        alpha: seg(t, 0.5, 1),
      })
    },
  },

  {
    id: 'calculation',
    title: 'The equation that tells us the answer',
    duration: 24000,
    narration:
      "Now the arithmetic. At the endpoint, moles of acid equal moles of base, because every hydrogen ion found one hydroxide. Moles are just concentration times volume, so the acid's concentration times its volume equals the base's concentration times its volume. We know three of those four numbers. We put in zero point one zero molar for the base, twenty-five milliliters for how much base we delivered, and twenty-five milliliters for how much acid we started with — and the acid's concentration solves to zero point one zero molar, exactly. The unknown is no longer unknown.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'C_a · V_a  =  C_b · V_b')

      // big central equation that reveals term by term
      const cx = vp.padL + w * 0.5
      const eqY = vp.padT + h * 0.35

      ctx.save()
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // "C_a · V_a  =  C_b · V_b"
      ctx.font = '700 36px "DM Serif Display", Georgia, serif'
      ctx.fillStyle = C.ink
      const reveal1 = seg(t, 0, 0.3)
      if (reveal1 > 0.1) {
        ctx.globalAlpha = reveal1
        ctx.fillText('Cₐ · Vₐ  =  C_b · V_b', cx, eqY)
      }
      ctx.globalAlpha = 1

      // numbers reveal below
      const numY = eqY + 72
      const reveal2 = seg(t, 0.3, 0.6)
      if (reveal2 > 0.1) {
        ctx.globalAlpha = reveal2
        ctx.font = '600 24px "DM Mono", monospace'
        ctx.fillStyle = C.sage
        ctx.fillText('Cₐ · (25.0 mL)  =  (0.10 M) · (25.0 mL)', cx, numY)
      }
      ctx.globalAlpha = 1

      // answer
      const reveal3 = seg(t, 0.6, 0.85)
      if (reveal3 > 0.1) {
        ctx.globalAlpha = reveal3
        ctx.font = '700 44px "DM Serif Display", Georgia, serif'
        ctx.fillStyle = C.amber
        ctx.fillText('Cₐ = 0.10 M', cx, numY + 80)
        // amber underline sweep
        ctx.strokeStyle = C.amber
        ctx.lineWidth = 2.5
        const underlineProgress = seg(t, 0.75, 0.95)
        const underlineX = cx - 110
        ctx.beginPath()
        ctx.moveTo(underlineX, numY + 110)
        ctx.lineTo(underlineX + 220 * underlineProgress, numY + 110)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.restore()

      callout(ctx, vp.padL + w * 0.1, vp.padT + h * 0.82, [
        'the unknown bottle is 0.10 M HCl',
        'measured with glassware alone',
      ], { accent: C.amber, alpha: seg(t, 0.85, 1) })
    },
  },
]

// Smooth color blend between two hex colors.
function blendColors(a, b, t) {
  const pa = hexToRgb(a)
  const pb = hexToRgb(b)
  if (!pa || !pb) return a
  const r = Math.round(lerp(pa.r, pb.r, t))
  const g = Math.round(lerp(pa.g, pb.g, t))
  const bl = Math.round(lerp(pa.b, pb.b, t))
  return `rgb(${r}, ${g}, ${bl})`
}
function hexToRgb(hex) {
  if (!hex || !hex.startsWith('#')) return null
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  }
}

export const TITRATION_EXPLAINER = {
  id: 'titration',
  title: 'Finding the unknown — acid-base titration',
  scenes,
}
