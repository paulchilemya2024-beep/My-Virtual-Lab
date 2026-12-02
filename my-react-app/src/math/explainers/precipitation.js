// Explainer for Precipitation Reactions -- two clear liquids meet and a
// cloudy solid rains out of solution. The star move is Ag⁺ + Cl⁻ → AgCl↓
// but we close with three other precipitates to show the pattern generalizes.
import { seg, lerp, ease, C, drawCanvas, callout, drawFlask, drawBeaker, drawMolecule, wash } from './_chemHelpers.js'

// Draw a cloud of tiny settling particles in a container, falling under gravity.
function drawPrecipCloud(ctx, cx, cy, w, h, count, color, { settle = 0, swirl = 0 } = {}) {
  ctx.save()
  for (let i = 0; i < count; i += 1) {
    const rand = (i * 9301 + 49297) % 233280 / 233280
    const rand2 = (i * 467 + 191) % 233280 / 233280
    const baseX = cx - w / 2 + rand * w
    // settle: 0 = all floating, 1 = all piled at bottom
    const settleY = cy + h / 2 - rand2 * h * 0.3
    const floatY = cy - h / 2 + rand2 * h
    const y = lerp(floatY, settleY, settle) + Math.sin(swirl + i) * 2
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(baseX, y, 1.6 + rand * 1.2, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

const scenes = [
  {
    id: 'clear',
    title: 'Two clear liquids',
    duration: 20000,
    narration:
      "Here are two beakers. Both liquids are perfectly clear, perfectly colorless. One holds silver nitrate — silver ions and nitrate ions, dissolved and drifting around separately. The other holds table salt dissolved in water — sodium ions and chloride ions, also drifting around separately. Nothing in either beaker looks like it is about to do anything. And yet when we pour one into the other, in less than a second, something spectacular happens.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'AgNO₃(aq) and NaCl(aq) — both colorless')
      const leftX = vp.padL + w * 0.3
      const rightX = vp.padL + w * 0.7
      const cy = vp.padT + h * 0.55
      drawBeaker(ctx, leftX, cy, 90, 0.7, 'rgba(184, 212, 232, 0.4)', { label: 'AgNO₃' })
      drawBeaker(ctx, rightX, cy, 90, 0.7, 'rgba(184, 212, 232, 0.4)', { label: 'NaCl' })
      // tiny floating ion labels inside
      const ph = t * 1.5
      const bob = (i, base) => base + Math.sin(ph + i) * 4
      drawMolecule(ctx, leftX - 18, bob(0, cy - 10), 'Ag⁺', C.gold, { radius: 11 })
      drawMolecule(ctx, leftX + 18, bob(1, cy + 10), 'NO₃⁻', C.sage, { radius: 13 })
      drawMolecule(ctx, rightX - 18, bob(2, cy - 10), 'Na⁺', C.amber, { radius: 11 })
      drawMolecule(ctx, rightX + 18, bob(3, cy + 10), 'Cl⁻', '#4a9d8a', { radius: 11 })
      callout(ctx, vp.padL + w * 0.07, vp.padT + h * 0.12, [
        'ions dissolved and separated',
        '— nothing happening alone',
      ], { alpha: seg(t, 0.4, 0.9) })
    },
  },

  {
    id: 'pour',
    title: 'Pour them together — cloudy snow',
    duration: 22000,
    narration:
      "Pour the two together and the moment they mix the solution turns milky, cloudy, white. A fine snow appears throughout the beaker. That snow is silver chloride — solid silver chloride, atoms that just a second ago were drifting around separately as ions, now locked into tiny crystals so dense they refuse to stay dissolved. The Ag plus and Cl minus had been looking for each other all along; they just needed to meet.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'Ag⁺ + Cl⁻ → AgCl ↓ (precipitate)')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.52
      const cloudDensity = Math.floor(ease(seg(t, 0.2, 0.7)) * 180)
      drawBeaker(ctx, cx, cy, 130, 0.75, 'rgba(184, 212, 232, 0.35)', { label: 'the mixture' })
      drawPrecipCloud(ctx, cx, cy, 100, 60, cloudDensity, '#ebe8e0', { settle: 0, swirl: t * 3 })
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.12, [
        'instant cloudy snow',
        '— solid AgCl forming',
      ], { accent: C.amber, alpha: seg(t, 0.5, 0.95) })
    },
  },

  {
    id: 'ionstory',
    title: 'Two ions, one crystal',
    duration: 22000,
    narration:
      "What is actually happening at the atomic level: each silver ion wanders through the mixture and eventually bumps into a chloride ion. They have opposite charges, so they attract each other, and when they touch they do not bounce off — they stick. One sticking pair finds a second pair nearby and the four line up into a tiny lattice. More pairs join. Within milliseconds the lattice is big enough to be a visible grain, and millions of grains together make the cloudiness.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'opposite ions attract and lock into a lattice')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.5
      const phase = ease(seg(t, 0.1, 0.55))
      const ag = { x: lerp(vp.padL + w * 0.25, cx - 14, phase), y: cy }
      const cl = { x: lerp(vp.padL + w * 0.75, cx + 14, phase), y: cy }
      drawMolecule(ctx, ag.x, ag.y, 'Ag⁺', C.gold, { radius: 20 })
      drawMolecule(ctx, cl.x, cl.y, 'Cl⁻', '#4a9d8a', { radius: 20 })
      if (phase > 0.95) {
        // crystal lattice: 3x3 grid of alternating ions
        const latticeAlpha = seg(t, 0.55, 0.9)
        ctx.save()
        ctx.globalAlpha = latticeAlpha
        for (let r = 0; r < 3; r += 1) {
          for (let cc = 0; cc < 3; cc += 1) {
            const kind = (r + cc) % 2 === 0 ? 'Ag⁺' : 'Cl⁻'
            const color = (r + cc) % 2 === 0 ? C.gold : '#4a9d8a'
            drawMolecule(ctx, cx - 44 + cc * 44, cy - 44 + r * 44, kind, color, { radius: 15 })
          }
        }
        ctx.restore()
      }
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.8, [
        'opposite charges attract',
        'then stack into a crystal',
      ], { alpha: seg(t, 0.55, 0.95) })
    },
  },

  {
    id: 'settle',
    title: 'And then they settle',
    duration: 20000,
    narration:
      "Left alone, the cloud does not stay suspended forever. The AgCl grains are far too dense for the water to hold up against gravity, so over a minute or two they slowly drift down and form a white layer at the bottom of the beaker. The liquid above gets clear again. That is the signature of a precipitation reaction — a cloud appears, and then a solid settles. If you poured off the water carefully, you would be left with a little pile of pure, dry silver chloride.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'gravity does the sorting — AgCl settles')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.52
      drawBeaker(ctx, cx, cy, 130, 0.75, 'rgba(184, 212, 232, 0.35)')
      const settle = ease(t)
      drawPrecipCloud(ctx, cx, cy, 100, 60, 180, '#ebe8e0', { settle, swirl: 0 })
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.12, [
        'too dense to stay suspended',
        '— falls to the bottom',
      ], { accent: C.sage, alpha: seg(t, 0.3, 0.9) })
    },
  },

  {
    id: 'others',
    title: 'The same trick with other ions',
    duration: 22000,
    narration:
      "The same thing happens with other ion pairs, and each gives its own signature color. Lead plus iodide drops a bright yellow powder. Copper plus hydroxide drops a pale blue sludge. Iron plus hydroxide drops a rust-orange one. Every one of these is the same story: two clear solutions, mix, snow. The color just tells you which crystal is forming. Chemists use this as a fingerprint — if you don't know what's in a solution, precipitate it and the color names the ion.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'other ion pairs → other colors')
      const samples = [
        { label: 'PbI₂', color: '#e8c250', formula: 'Pb²⁺ + 2I⁻' },
        { label: 'AgCl', color: '#ebe8e0', formula: 'Ag⁺ + Cl⁻' },
        { label: 'Cu(OH)₂', color: '#7ab0d4', formula: 'Cu²⁺ + 2OH⁻' },
        { label: 'Fe(OH)₃', color: '#c47a4a', formula: 'Fe³⁺ + 3OH⁻' },
      ]
      samples.forEach((s, i) => {
        const reveal = ease(seg(t, 0.05 + i * 0.15, 0.25 + i * 0.15))
        if (reveal < 0.01) return
        const sx = vp.padL + w * (0.15 + (i / (samples.length - 1)) * 0.7)
        const sy = vp.padT + h * 0.5
        ctx.save()
        ctx.globalAlpha = reveal
        drawBeaker(ctx, sx, sy, 68, 0.75, 'rgba(184, 212, 232, 0.35)')
        drawPrecipCloud(ctx, sx, sy, 50, 40, 80, s.color, { settle: 0.6, swirl: 0 })
        ctx.fillStyle = C.ink
        ctx.font = '700 11px "DM Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(s.label, sx, sy + 62)
        ctx.fillStyle = C.inkSoft
        ctx.font = '500 10px "DM Sans", sans-serif'
        ctx.fillText(s.formula, sx, sy + 76)
        ctx.restore()
      })
      callout(ctx, vp.padL + w * 0.08, vp.padT + h * 0.84, [
        'color = fingerprint',
        'of which crystal forms',
      ], { alpha: seg(t, 0.75, 1) })
    },
  },

  {
    id: 'realworld',
    title: 'How the world uses this',
    duration: 20000,
    narration:
      "This is not a textbook curiosity — precipitation is a working tool. Water treatment plants add aluminum sulfate to dirty river water so impurities glom onto the precipitate and sink to the bottom. Early black-and-white photography was literally the slow precipitation of silver halide crystals on a film plate exposed to light. Your own kidneys use calcium phosphate precipitation to build the bone minerals in your spine. Two ions, meeting. Solid, appearing. The trick runs the natural world.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'water treatment · photography · bone growth')
      const items = ['💧 water treatment', '📷 photographic film', '🦴 bone mineralization']
      items.forEach((label, i) => {
        const reveal = ease(seg(t, 0.1 + i * 0.22, 0.3 + i * 0.22))
        if (reveal < 0.02) return
        ctx.save()
        ctx.globalAlpha = reveal
        ctx.fillStyle = C.ink
        ctx.font = '600 18px "DM Serif Display", Georgia, serif'
        ctx.textAlign = 'center'
        ctx.fillText(label, vp.padL + w * 0.5, vp.padT + h * (0.3 + i * 0.18))
        ctx.restore()
      })
      callout(ctx, vp.padL + w * 0.1, vp.padT + h * 0.84, [
        'two ions meet. a solid appears.',
        'the trick runs the natural world.',
      ], { accent: C.amber, alpha: seg(t, 0.8, 1) })
    },
  },
]

export const PRECIPITATION_EXPLAINER = {
  id: 'precipitation',
  title: 'Precipitation — two clear liquids, one cloudy solid',
  scenes,
}
