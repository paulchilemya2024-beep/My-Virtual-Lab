// Explainer for the pH Indicators lab -- a journey from one purple cabbage
// juice to the whole pH rainbow, then testing household samples against it.
import { seg, lerp, ease, C, drawCanvas, callout, drawFlask, drawMolecule, wash, blendColors } from './_chemHelpers.js'

// pH 1..14 -> hex color on a cabbage-juice-indicator palette.
const PH_PALETTE = [
  { ph: 1, color: '#d65050' },
  { ph: 2, color: '#e07a4a' },
  { ph: 3, color: '#e6a04e' },
  { ph: 4, color: '#dcc06a' },
  { ph: 5, color: '#bfb47a' },
  { ph: 6, color: '#9d6fa6' },
  { ph: 7, color: '#8a4a7a' },
  { ph: 8, color: '#5a5a9a' },
  { ph: 9, color: '#4a7aa8' },
  { ph: 10, color: '#4a9d8a' },
  { ph: 11, color: '#6ab06a' },
  { ph: 12, color: '#8ac44a' },
  { ph: 13, color: '#c6c650' },
  { ph: 14, color: '#d6d670' },
]
const colorForPh = (ph) => {
  const i = Math.max(0, Math.min(PH_PALETTE.length - 1, Math.round(ph) - 1))
  return PH_PALETTE[i].color
}

// Draw a horizontal pH ladder, 1 → 14, colored squares with labels.
function drawPhRainbow(ctx, x, y, w, h, { highlight = null, alpha = 1 } = {}) {
  ctx.save()
  ctx.globalAlpha = alpha
  const step = w / PH_PALETTE.length
  PH_PALETTE.forEach((p, i) => {
    ctx.fillStyle = p.color
    ctx.fillRect(x + i * step, y, step - 2, h)
    ctx.fillStyle = C.ink
    ctx.font = '600 11px "DM Mono", monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText(String(p.ph), x + i * step + step / 2, y + h + 4)
    if (highlight === p.ph) {
      ctx.strokeStyle = C.amber
      ctx.lineWidth = 3
      ctx.strokeRect(x + i * step - 1, y - 2, step, h + 4)
    }
  })
  ctx.fillStyle = C.ink
  ctx.font = '500 11px "DM Sans", sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText('acidic', x, y - 8)
  ctx.textAlign = 'right'
  ctx.fillText('basic', x + w, y - 8)
  ctx.restore()
}

const scenes = [
  {
    id: 'cabbage',
    title: 'One juice, every color',
    duration: 20000,
    narration:
      "Red cabbage contains a molecule called anthocyanin — the same pigment that makes blueberries blue and roses red. Chop the cabbage, soak it in warm water, and you get a bottle of deep purple juice. That juice has a remarkable property: it is a chemical chameleon. A single splash of it can tell you whether something is an acid or a base or neither, just by the color it turns, and it will do this for us across the entire pH scale from 1 to 14.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'red cabbage juice — a pH chameleon')
      const cx = vp.padL + vp.width * 0.5
      const cy = vp.padT + vp.height * 0.5
      wash(ctx, cx, cy, 120, C.violet, 0.4)
      drawFlask(ctx, cx, cy, 90, 0.78, '#8a4a7a', { showMolecules: 10, moleculePhase: t * 2 })
      callout(ctx, vp.padL + vp.width * 0.05, vp.padT + vp.height * 0.78, [
        'anthocyanin — the pigment',
        'that senses acidity',
      ], { alpha: seg(t, 0.4, 0.8) })
    },
  },

  {
    id: 'rainbow',
    title: 'The whole pH ladder, 1 to 14',
    duration: 22000,
    narration:
      "Mix the juice with liquids of different pH and it lays itself out like a rainbow. At pH 1 — stomach acid territory — it turns bright red. At pH 7 — pure water — it stays its natural violet. At pH 14 — concentrated oven cleaner — it swings to greenish yellow. The scale runs from strongly acidic on the left, through neutral in the middle, to strongly basic on the right, and every integer step is actually a factor-of-ten change in hydrogen ion concentration.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'pH 1 → 14 — each step is ×10 in H⁺')
      const w = vp.width
      const h = vp.height
      const barX = vp.padL + w * 0.1
      const barY = vp.padT + h * 0.42
      const barW = w * 0.8
      const reveal = ease(seg(t, 0.1, 0.7))
      drawPhRainbow(ctx, barX, barY, barW * reveal, 42, { alpha: 1 })
      callout(ctx, vp.padL + w * 0.1, vp.padT + h * 0.72, [
        'each step = 10× more H⁺',
        'pH 1 is 1,000,000× pH 7',
      ], { alpha: seg(t, 0.7, 1) })
    },
  },

  {
    id: 'lemon',
    title: 'Testing lemon juice — bright red',
    duration: 22000,
    narration:
      "Now the real test. Take a few drops of lemon juice and add them to the cabbage indicator. Instantly the purple shifts to a bright warm red. That is anthocyanin registering a pH around 2 — citric acid is a strong one for a kitchen ingredient. The indicator does not just say 'acid'; it tells you HOW acidic, because the specific red on this end is only triggered by the lowest pH range, and the softer orange you'd get from vinegar would sit one step over.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'lemon juice → pH ≈ 2')
      const w = vp.width
      const h = vp.height
      const cx = vp.padL + w * 0.3
      const cy = vp.padT + h * 0.5
      // phase: purple → red as "drops" fall
      const fillColor = blendColors('#8a4a7a', colorForPh(2), ease(seg(t, 0.2, 0.6)))
      drawFlask(ctx, cx, cy, 80, 0.75, fillColor, { showMolecules: 8, moleculePhase: t * 2 })
      // "+ lemon" label
      callout(ctx, vp.padL + w * 0.52, vp.padT + h * 0.3, ['+ a few drops', 'of LEMON JUICE'], {
        accent: C.amber,
        alpha: seg(t, 0.05, 0.3),
      })
      // pH ladder with highlight at 2
      drawPhRainbow(ctx, vp.padL + w * 0.52, vp.padT + h * 0.56, w * 0.42, 28, {
        highlight: 2,
        alpha: seg(t, 0.55, 0.9),
      })
    },
  },

  {
    id: 'soap',
    title: 'Testing soap water — teal blue',
    duration: 22000,
    narration:
      "Swap the lemon for a scoop of dissolved soap. Soap is a base, specifically because of leftover hydroxide ions from the lye used to make it, and the indicator reacts. The deep purple turns a cool teal blue — pH 9 or 10 territory. The anthocyanin molecule is actually physically rearranging under the influence of the OH minus ions, changing which wavelengths of light it absorbs, and therefore which color it reflects back to our eyes. The chemistry IS the color.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'soap water → pH ≈ 10')
      const w = vp.width
      const h = vp.height
      const cx = vp.padL + w * 0.3
      const cy = vp.padT + h * 0.5
      const fillColor = blendColors('#8a4a7a', colorForPh(10), ease(seg(t, 0.2, 0.6)))
      drawFlask(ctx, cx, cy, 80, 0.75, fillColor, { showMolecules: 8, moleculePhase: t * 2 })
      callout(ctx, vp.padL + w * 0.52, vp.padT + h * 0.3, ['+ soap', 'dissolved in water'], {
        accent: C.sage,
        alpha: seg(t, 0.05, 0.3),
      })
      drawPhRainbow(ctx, vp.padL + w * 0.52, vp.padT + h * 0.56, w * 0.42, 28, {
        highlight: 10,
        alpha: seg(t, 0.55, 0.9),
      })
    },
  },

  {
    id: 'coffee',
    title: 'Coffee — gentle amber',
    duration: 20000,
    narration:
      "Coffee is next. Pour a sip of brewed coffee into the indicator and it shifts to a warm amber-rose. That is around pH 5 — mildly acidic, which actually matches how coffee tastes on the tongue. Not every acid is lemon-strong. Your blood sits at a tightly controlled pH of about 7.4, soda sits around 3, milk around 6.5. The indicator tells us that chemistry is not a binary of acid or base, it is a continuous scale, and most everyday things live somewhere in the gentle middle.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'coffee → pH ≈ 5')
      const w = vp.width
      const h = vp.height
      const cx = vp.padL + w * 0.3
      const cy = vp.padT + h * 0.5
      const fillColor = blendColors('#8a4a7a', colorForPh(5), ease(seg(t, 0.2, 0.6)))
      drawFlask(ctx, cx, cy, 80, 0.75, fillColor, { showMolecules: 8, moleculePhase: t * 2 })
      callout(ctx, vp.padL + w * 0.52, vp.padT + h * 0.3, ['+ brewed', 'COFFEE'], {
        accent: C.brown,
        alpha: seg(t, 0.05, 0.3),
      })
      drawPhRainbow(ctx, vp.padL + w * 0.52, vp.padT + h * 0.56, w * 0.42, 28, {
        highlight: 5,
        alpha: seg(t, 0.55, 0.9),
      })
    },
  },

  {
    id: 'library',
    title: 'The whole kitchen, on one scale',
    duration: 26000,
    narration:
      "And that is really the whole trick. With one bottle of homemade indicator and a few teaspoons of household liquids, we can line up the entire kitchen on one scale: stomach acid at 1, lemon at 2, coffee at 5, milk at 6, pure water at 7, baking soda solution at 9, soap at 10, oven cleaner at 14. A chemist looking at this chart sees an entire invisible property made visible — one that drives corrosion, taste, enzyme behavior, fish survival, and the color of hydrangeas. All from a little cabbage juice.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'household pH library')
      const w = vp.width
      const h = vp.height
      // top row of six small labeled flasks across pH span
      const samples = [
        { label: 'stomach', ph: 1 },
        { label: 'lemon', ph: 2 },
        { label: 'coffee', ph: 5 },
        { label: 'water', ph: 7 },
        { label: 'soap', ph: 10 },
        { label: 'cleaner', ph: 13 },
      ]
      const rowY = vp.padT + h * 0.35
      samples.forEach((s, i) => {
        const reveal = seg(t, 0.05 + i * 0.1, 0.25 + i * 0.1)
        if (reveal < 0.02) return
        const sx = vp.padL + w * (0.1 + (i / (samples.length - 1)) * 0.8)
        ctx.save()
        ctx.globalAlpha = reveal
        drawFlask(ctx, sx, rowY, 48, 0.72, colorForPh(s.ph), { showMolecules: 0 })
        ctx.fillStyle = C.ink
        ctx.font = '600 11px "DM Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(s.label, sx, rowY + 48)
        ctx.font = '500 10px "DM Sans", sans-serif'
        ctx.fillStyle = C.inkSoft
        ctx.fillText(`pH ${s.ph}`, sx, rowY + 62)
        ctx.restore()
      })
      drawPhRainbow(ctx, vp.padL + w * 0.1, vp.padT + h * 0.72, w * 0.8, 36, {
        alpha: seg(t, 0.75, 1),
      })
    },
  },
]

export const INDICATORS_EXPLAINER = {
  id: 'indicators',
  title: 'Reading the pH scale with cabbage juice',
  scenes,
}
