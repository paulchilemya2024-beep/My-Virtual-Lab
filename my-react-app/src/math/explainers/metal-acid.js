// Explainer for Metals & Acids. Zinc dropped into HCl fizzes, releasing H₂.
// Then the reactivity series: magnesium (wild), zinc (steady), iron (lazy),
// copper (nothing). Closes with the pop test and real-world corrosion.
import { seg, lerp, ease, C, drawCanvas, callout, drawFlask, drawBeaker, drawMolecule, drawBubble, wash } from './_chemHelpers.js'

// Draw a vertical metal strip (slight lean so it looks dropped, not placed).
function drawMetalStrip(ctx, cx, cy, h, color, { eaten = 0, label = null } = {}) {
  ctx.save()
  const w = 10
  const remaining = 1 - eaten
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 1.5
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(cx - w / 2, cy - h / 2)
  ctx.lineTo(cx + w / 2, cy - h / 2)
  ctx.lineTo(cx + w / 2, cy - h / 2 + h * remaining)
  // jagged bottom edge if eaten
  if (eaten > 0.02) {
    ctx.lineTo(cx + w / 2 - 2, cy - h / 2 + h * remaining + 3)
    ctx.lineTo(cx, cy - h / 2 + h * remaining + 1)
    ctx.lineTo(cx - w / 2 + 2, cy - h / 2 + h * remaining + 3)
  }
  ctx.lineTo(cx - w / 2, cy - h / 2 + h * remaining)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  if (label) {
    ctx.fillStyle = C.ink
    ctx.font = '600 11px "DM Mono", monospace'
    ctx.textAlign = 'center'
    ctx.fillText(label, cx, cy + h / 2 + 16)
  }
  ctx.restore()
}

const scenes = [
  {
    id: 'drop',
    title: 'A strip of zinc meets hydrochloric acid',
    duration: 20000,
    narration:
      "Here is a small strip of zinc, dull gray, and a beaker of hydrochloric acid — the same acid your stomach uses to digest food. Nothing exciting about either on its own. But drop the zinc in, and within a second the surface of the metal starts to fizz. Thousands of tiny bubbles form along its length and stream up through the liquid. The reaction does not need heat, it does not need any help — contact is enough. Something inside the metal is ready to react with something inside the acid.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'Zn + HCl → Zn surface fizzes')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.55
      drawBeaker(ctx, cx, cy, 130, 0.75, 'rgba(184, 212, 232, 0.4)', { label: 'HCl (aq)' })
      // strip appears, then gets dropped into liquid
      const dropPhase = ease(seg(t, 0.1, 0.35))
      const stripY = lerp(vp.padT + h * 0.15, cy, dropPhase)
      drawMetalStrip(ctx, cx, stripY, 70, '#9ea0a2', { label: 'Zn strip' })
      // bubbles from strip surface after dropped
      const fizzing = seg(t, 0.4, 1)
      if (fizzing > 0.1) {
        const count = Math.floor(fizzing * 30)
        for (let i = 0; i < count; i += 1) {
          const seed = ((i * 31 + t * 150) % 100) / 100
          const bx = cx + ((i % 2 === 0 ? -1 : 1) * (5 + (i * 7) % 10))
          const by = lerp(cy + 20, cy - 60, (seed + t) % 1)
          drawBubble(ctx, bx, by, 2 + ((i * 3) % 3), (1 - seed) * fizzing)
        }
      }
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.12, [
        'instant fizzing — but no heat, no help',
        '— metal and acid simply react',
      ], { alpha: seg(t, 0.55, 0.95) })
    },
  },

  {
    id: 'chemistry',
    title: 'The atoms are swapping partners',
    duration: 24000,
    narration:
      "Zoom into the fizz. Each zinc atom at the metal surface loses two electrons to the acid, becoming a positive zinc ion that dissolves off the strip and into the solution. The electrons it left behind travel through the metal to a different spot on the surface, where they meet two hydrogen ions from the acid. Two H plus plus two electrons gives one molecule of hydrogen gas — H₂ — and that is what is bubbling out. Zinc plus two HCl gives zinc chloride plus hydrogen gas. The metal literally dissolves, and the acid releases its hydrogen.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'Zn + 2 HCl  →  ZnCl₂  +  H₂ ↑')
      const row = vp.padT + h * 0.5
      const reveal = ease(seg(t, 0.1, 0.4))
      ctx.save()
      ctx.globalAlpha = reveal
      drawMolecule(ctx, vp.padL + w * 0.1, row, 'Zn', '#9ea0a2', { radius: 24 })
      drawMolecule(ctx, vp.padL + w * 0.22, row, 'HCl', C.rose, { radius: 20 })
      drawMolecule(ctx, vp.padL + w * 0.32, row, 'HCl', C.rose, { radius: 20 })
      ctx.restore()
      const arrowReveal = ease(seg(t, 0.4, 0.6))
      if (arrowReveal > 0.01) {
        ctx.save()
        ctx.globalAlpha = arrowReveal
        ctx.strokeStyle = C.sage
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(vp.padL + w * 0.4, row)
        ctx.lineTo(vp.padL + w * 0.52, row)
        ctx.stroke()
        ctx.restore()
      }
      const prodReveal = ease(seg(t, 0.6, 0.9))
      if (prodReveal > 0.01) {
        ctx.save()
        ctx.globalAlpha = prodReveal
        drawMolecule(ctx, vp.padL + w * 0.63, row, 'ZnCl₂', C.gold, { radius: 24 })
        drawMolecule(ctx, vp.padL + w * 0.82, row, 'H₂', C.acid, { radius: 22 })
        // up arrow on H2 to show it's a gas
        ctx.strokeStyle = C.sage
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(vp.padL + w * 0.82, row - 30)
        ctx.lineTo(vp.padL + w * 0.82, row - 50)
        ctx.lineTo(vp.padL + w * 0.82 - 4, row - 44)
        ctx.moveTo(vp.padL + w * 0.82, row - 50)
        ctx.lineTo(vp.padL + w * 0.82 + 4, row - 44)
        ctx.stroke()
        ctx.restore()
      }
      callout(ctx, vp.padL + w * 0.08, vp.padT + h * 0.82, [
        'metal dissolves as ions',
        'acid releases its H as gas',
      ], { alpha: seg(t, 0.85, 1) })
    },
  },

  {
    id: 'series',
    title: 'Not every metal is as eager as zinc',
    duration: 26000,
    narration:
      "Try the same acid with different metals. Magnesium reacts ferociously — the fizzing is so violent the strip can actually jump around the beaker, and the solution gets noticeably warm. Zinc, the one we just saw, reacts steadily — a reliable, textbook-friendly rate. Iron reacts slowly — the fizz is there but you have to look for it, and over hours the strip pits and dissolves. Copper, dropped into the same acid, does absolutely nothing. Not a bubble, not a tarnish, not a change. Copper is below hydrogen in a list chemists call the reactivity series.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'reactivity series — Mg > Zn > Fe > Cu')
      const metals = [
        { label: 'Mg', color: '#d4d0c8', rate: 1.0, eaten: 0.7 },
        { label: 'Zn', color: '#9ea0a2', rate: 0.55, eaten: 0.35 },
        { label: 'Fe', color: '#7a6250', rate: 0.2, eaten: 0.08 },
        { label: 'Cu', color: '#b87333', rate: 0.0, eaten: 0.0 },
      ]
      metals.forEach((m, i) => {
        const reveal = ease(seg(t, 0.1 + i * 0.15, 0.3 + i * 0.15))
        if (reveal < 0.01) return
        const sx = vp.padL + w * (0.15 + (i / (metals.length - 1)) * 0.7)
        const sy = vp.padT + h * 0.52
        ctx.save()
        ctx.globalAlpha = reveal
        drawBeaker(ctx, sx, sy, 72, 0.75, 'rgba(184, 212, 232, 0.4)')
        const eatProg = reveal * m.eaten
        drawMetalStrip(ctx, sx, sy - 4, 52, m.color, { eaten: eatProg, label: m.label })
        // bubbles proportional to rate
        const count = Math.floor(m.rate * 20)
        for (let j = 0; j < count; j += 1) {
          const seed = ((j * 17 + t * 140) % 100) / 100
          const bx = sx + ((j * 5) % 12) - 6
          const by = lerp(sy + 20, sy - 30, (seed + t) % 1)
          drawBubble(ctx, bx, by, 1.5 + ((j * 3) % 2), (1 - seed) * reveal)
        }
        ctx.restore()
      })
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.88, [
        'eagerness varies hugely — Cu doesn\'t react at all',
      ], { alpha: seg(t, 0.75, 1) })
    },
  },

  {
    id: 'poptest',
    title: 'The pop test — proving it\'s really hydrogen',
    duration: 22000,
    narration:
      "How do we know the gas coming off is really hydrogen? There is a classic school test: collect a little of the gas in an upside-down test tube — because hydrogen is lighter than air it will rise and stay there — then bring a lit splint up to the open end. If it is hydrogen, you hear a sharp 'pop'. That pop is the trapped hydrogen suddenly reacting with the oxygen in the air, triggered by the flame. Two H₂ plus one O₂ gives two H₂O, releasing enough heat in a tenth of a second to make a tiny sound.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'bring a flame → H₂ + O₂ → H₂O + POP')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.5
      // inverted test tube (upside down)
      ctx.save()
      ctx.strokeStyle = C.ink
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(cx - 20, cy + 60)
      ctx.lineTo(cx - 20, cy - 50)
      ctx.arc(cx, cy - 50, 20, Math.PI, 0, false)
      ctx.lineTo(cx + 20, cy + 60)
      ctx.stroke()
      // H₂ gas inside (bubbly dots)
      for (let i = 0; i < 10; i += 1) {
        const bx = cx + (((i * 29) % 30) - 15)
        const by = cy - 30 + ((i * 13) % 60)
        drawBubble(ctx, bx, by, 2.5, 0.5)
      }
      ctx.restore()
      // flame approaching from below
      const flamePhase = ease(seg(t, 0.2, 0.55))
      const flameY = lerp(cy + 130, cy + 70, flamePhase)
      ctx.save()
      ctx.fillStyle = C.amber
      ctx.beginPath()
      ctx.moveTo(cx, flameY - 20)
      ctx.quadraticCurveTo(cx - 10, flameY, cx, flameY + 10)
      ctx.quadraticCurveTo(cx + 10, flameY, cx, flameY - 20)
      ctx.fill()
      ctx.restore()
      // POP burst
      const popPhase = seg(t, 0.55, 0.7)
      if (popPhase > 0.01 && popPhase < 1) {
        const burst = Math.sin(popPhase * Math.PI) * 0.8
        ctx.save()
        ctx.globalAlpha = burst
        wash(ctx, cx, cy - 30, 70, C.amber, 0.7)
        ctx.font = '700 36px "DM Serif Display", Georgia, serif'
        ctx.fillStyle = C.ink
        ctx.textAlign = 'center'
        ctx.fillText('POP!', cx, cy - 30)
        ctx.restore()
      }
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.84, [
        'a squeaky pop confirms',
        'the gas was hydrogen',
      ], { accent: C.amber, alpha: seg(t, 0.75, 1) })
    },
  },

  {
    id: 'rust',
    title: 'The slow-motion version — rust',
    duration: 22000,
    narration:
      "In the real world, this same chemistry happens every day, just at a crawling pace. Air contains a little water, and that water contains dissolved carbon dioxide, which is slightly acidic. When that mild acid sits in contact with iron — on a bridge, a nail, the body of a car — it does exactly what the HCl did in the flask: it pulls iron atoms off as ions. The result is rust. That is why we paint iron, galvanize it with a layer of zinc, or alloy it with chromium to make stainless steel. We are either keeping the acid away, or giving it something more eager to react with first.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'rust is slow metal-acid chemistry')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.5
      // iron bar on left, rusting over time
      const rustProg = ease(t)
      const barLeft = vp.padL + w * 0.2
      ctx.save()
      // base iron bar
      ctx.fillStyle = '#7a6250'
      ctx.strokeStyle = C.ink
      ctx.lineWidth = 2
      ctx.fillRect(barLeft - 40, cy - 14, 160, 28)
      ctx.strokeRect(barLeft - 40, cy - 14, 160, 28)
      // rust blooming over
      ctx.globalAlpha = rustProg
      ctx.fillStyle = '#c47a4a'
      for (let i = 0; i < 30; i += 1) {
        const rx = barLeft - 40 + ((i * 29) % 160)
        const ry = cy - 14 + ((i * 13) % 28)
        ctx.beginPath()
        ctx.arc(rx, ry, 3 + ((i * 5) % 4), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
      // time arrow label
      ctx.save()
      ctx.font = '500 12px "DM Mono", monospace'
      ctx.fillStyle = C.inkSoft
      ctx.textAlign = 'center'
      ctx.fillText('→ time →', cx, cy + 40)
      ctx.restore()
      callout(ctx, vp.padL + w * 0.07, vp.padT + h * 0.84, [
        'paint, zinc coating or alloying',
        'is the fix — keep the acid out',
      ], { alpha: seg(t, 0.65, 1) })
    },
  },

  {
    id: 'summary',
    title: 'One rule, many stories',
    duration: 18000,
    narration:
      "So one simple principle covers the fizz in the beaker, the squeaky pop at the end of the test tube, and the slow redness creeping across an abandoned bridge. Any metal more reactive than hydrogen will give up its electrons to an acid, releasing hydrogen gas and dissolving in the process. The only questions are: how fast, how dramatically, and whether we have planned for it or been caught out by it.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'the one rule')
      const items = [
        { t: 0.1, label: 'metal + acid → salt + H₂' },
        { t: 0.35, label: 'reactivity above H → it reacts' },
        { t: 0.6, label: 'reactivity below H → nothing' },
      ]
      items.forEach((row) => {
        const reveal = ease(seg(t, row.t, row.t + 0.2))
        if (reveal < 0.02) return
        ctx.save()
        ctx.globalAlpha = reveal
        ctx.font = '600 18px "DM Serif Display", Georgia, serif'
        ctx.fillStyle = C.ink
        ctx.textAlign = 'center'
        ctx.fillText(row.label, vp.padL + w * 0.5, vp.padT + h * (0.3 + row.t * 0.5))
        ctx.restore()
      })
    },
  },
]

export const METAL_ACID_EXPLAINER = {
  id: 'metal-acid',
  title: 'Metals meeting acids — fizz, pop, rust',
  scenes,
}
