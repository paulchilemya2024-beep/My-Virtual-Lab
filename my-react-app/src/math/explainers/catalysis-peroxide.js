// Explainer for Catalysing Hydrogen Peroxide. Walks from "the bottle is quiet"
// through "add a sprinkle of MnO₂" to the elephant-toothpaste fountain, then
// explains the energy-barrier story and why enzymes let your body do the
// same thing a thousand times a second.
import { seg, lerp, ease, C, drawCanvas, callout, drawFlask, drawBeaker, drawMolecule, drawBubble, wash } from './_chemHelpers.js'

const scenes = [
  {
    id: 'quiet',
    title: 'A quiet bottle of hydrogen peroxide',
    duration: 20000,
    narration:
      "A bottle of hydrogen peroxide — the same three-percent solution you buy for cleaning cuts — sits on the bench, completely still. Nothing visible is happening, and that looks like chemical boredom, but it is not. The peroxide molecules inside are actually in a thermodynamically unstable state: they would very much like to break apart into water and oxygen gas. They just cannot find a fast way to do it. The reaction is possible — it is simply slow.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'H₂O₂ bottle — wants to decompose, but slowly')
      const w = vp.width
      const h = vp.height
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.52
      // bottle (tall rectangle with a neck)
      wash(ctx, cx, cy, 110, C.sage, 0.15)
      drawBeaker(ctx, cx, cy, 90, 0.78, 'rgba(184, 232, 224, 0.5)', { label: 'H₂O₂  (3%)' })
      // a few lazy H2O2 molecules bobbing
      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * Math.PI * 2 + t * 0.6
        const r = 24 + Math.sin(t * 2 + i) * 4
        drawMolecule(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.5, 'H₂O₂', C.acid, { radius: 14 })
      }
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.14, [
        'molecule WANTS to break apart',
        'into H₂O + O₂  — but can\'t find a path',
      ], { alpha: seg(t, 0.4, 0.9) })
    },
  },

  {
    id: 'sprinkle',
    title: 'A pinch of catalyst — the dam breaks',
    duration: 22000,
    narration:
      "Sprinkle a pinch of manganese dioxide powder into the bottle. Before the grains even finish settling, the surface foams, bubbles start erupting from everywhere, steam pours out of the neck — the whole bottle is turning into a fountain of oxygen gas. Nothing was added except black powder, and the powder itself does not change; if you filter the foam afterwards, every grain of manganese dioxide is still there, exactly as it was. Yet the peroxide is gone, converted entirely to water and oxygen.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'MnO₂ added — reaction explodes into bubbles')
      const w = vp.width
      const h = vp.height
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.52
      drawBeaker(ctx, cx, cy, 90, 0.78, 'rgba(184, 232, 224, 0.5)')
      // MnO2 specks (settled at bottom)
      for (let i = 0; i < 25; i += 1) {
        const rx = (i * 83) % 60 - 30
        ctx.fillStyle = '#2a251e'
        ctx.beginPath()
        ctx.arc(cx + rx, cy + 30, 1.3, 0, Math.PI * 2)
        ctx.fill()
      }
      // bubble burst — count grows with t, rise upward and fade out past neck
      const intensity = ease(seg(t, 0.15, 0.6))
      const bubbleCount = Math.floor(intensity * 80)
      for (let i = 0; i < bubbleCount; i += 1) {
        const seed = (i * 47.3 + t * 180) % 100 / 100
        const rx = ((i * 97) % 50) - 25
        const bx = cx + rx
        const by = lerp(cy + 30, cy - 70 - i * 0.8, (seed + t * 2) % 1)
        const alpha = 1 - (seed + t * 2) % 1
        drawBubble(ctx, bx, by, 2 + ((i * 7) % 4), alpha)
      }
      callout(ctx, vp.padL + w * 0.68, vp.padT + h * 0.3, [
        'MnO₂ is the catalyst',
        'reaction rate × 10,000',
      ], { accent: C.amber, alpha: seg(t, 0.4, 0.9) })
    },
  },

  {
    id: 'equation',
    title: 'Water and oxygen, and nothing else',
    duration: 20000,
    narration:
      "The chemistry itself is simple. Two molecules of hydrogen peroxide — H₂O₂ — rearrange into two molecules of water and one molecule of oxygen gas. The oxygen is what you see bubbling out. The water just joins what is already in the bottle. The manganese dioxide does not appear in the equation at all. It is a catalyst — it makes the reaction go, but it is not consumed by the reaction, which is why one tiny pinch can decompose a whole bottle.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, '2 H₂O₂  →  2 H₂O  +  O₂  (MnO₂ untouched)')
      const w = vp.width
      const h = vp.height
      const row = vp.padT + h * 0.5
      const reveal = ease(seg(t, 0.1, 0.5))
      // left: two H2O2
      ctx.save()
      ctx.globalAlpha = reveal
      drawMolecule(ctx, vp.padL + w * 0.15, row, 'H₂O₂', C.acid, { radius: 26 })
      drawMolecule(ctx, vp.padL + w * 0.27, row, 'H₂O₂', C.acid, { radius: 26 })
      ctx.restore()
      // arrow
      const arrowReveal = ease(seg(t, 0.45, 0.65))
      if (arrowReveal > 0.01) {
        ctx.save()
        ctx.globalAlpha = arrowReveal
        ctx.strokeStyle = C.sage
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(vp.padL + w * 0.38, row)
        ctx.lineTo(vp.padL + w * 0.5, row)
        ctx.stroke()
        // MnO₂ label above arrow (catalyst)
        ctx.fillStyle = C.amber
        ctx.font = '700 14px "DM Serif Display", Georgia, serif'
        ctx.textAlign = 'center'
        ctx.fillText('MnO₂', vp.padL + w * 0.44, row - 14)
        ctx.restore()
      }
      // right: 2 H2O + O2
      const prodReveal = ease(seg(t, 0.65, 0.95))
      if (prodReveal > 0.01) {
        ctx.save()
        ctx.globalAlpha = prodReveal
        drawMolecule(ctx, vp.padL + w * 0.58, row, 'H₂O', C.acid, { radius: 24 })
        drawMolecule(ctx, vp.padL + w * 0.7, row, 'H₂O', C.acid, { radius: 24 })
        drawMolecule(ctx, vp.padL + w * 0.85, row, 'O₂', C.base, { radius: 26 })
        ctx.restore()
      }
      callout(ctx, vp.padL + w * 0.08, vp.padT + h * 0.84, [
        'catalyst speeds the reaction',
        'but is not consumed',
      ], { alpha: seg(t, 0.85, 1) })
    },
  },

  {
    id: 'barrier',
    title: 'Lowering the mountain pass',
    duration: 24000,
    narration:
      "A chemical reaction is like trying to roll a boulder over a ridge. The boulder can reach a lower valley on the other side — that is the energy it releases — but first it has to be pushed up and over. The height of that ridge is called the activation energy, and for peroxide decomposition without a catalyst, the ridge is just high enough that only the occasional thermally-wild molecule makes it over. A catalyst does not change the valleys — the reaction's energy budget is identical. It lowers the ridge. Suddenly most molecules have enough energy to get over.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'activation energy — the ridge the reaction climbs')
      const w = vp.width
      const h = vp.height
      // two energy profiles: tall ridge (no catalyst), low ridge (catalyst)
      const baseY = vp.padT + h * 0.72
      const peakY = vp.padT + h * 0.22
      const loweredPeakY = vp.padT + h * 0.46
      const endY = vp.padT + h * 0.58
      const x0 = vp.padL + w * 0.1
      const x1 = vp.padL + w * 0.4
      const x2 = vp.padL + w * 0.7
      const x3 = vp.padL + w * 0.9
      const catalystT = ease(seg(t, 0.3, 0.7))
      const currentPeak = lerp(peakY, loweredPeakY, catalystT)

      ctx.save()
      ctx.strokeStyle = C.sage
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(x0, baseY)
      ctx.quadraticCurveTo(x1, currentPeak + 20, (x1 + x2) / 2, currentPeak)
      ctx.quadraticCurveTo(x2, currentPeak + 20, x3, endY)
      ctx.stroke()

      // energy labels
      ctx.fillStyle = C.ink
      ctx.font = '600 12px "DM Mono", monospace'
      ctx.textAlign = 'center'
      ctx.fillText('reactants', x0, baseY + 18)
      ctx.fillText('products', x3, endY + 18)
      ctx.fillStyle = C.amber
      ctx.fillText('activation energy', (x1 + x2) / 2, currentPeak - 12)
      // arrow showing lowering
      if (catalystT > 0.1 && catalystT < 0.95) {
        ctx.strokeStyle = C.amber
        ctx.lineWidth = 2
        ctx.setLineDash([4, 4])
        ctx.beginPath()
        ctx.moveTo((x1 + x2) / 2 + 60, peakY)
        ctx.lineTo((x1 + x2) / 2 + 60, currentPeak)
        ctx.stroke()
        ctx.setLineDash([])
      }
      ctx.restore()

      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.84, [
        'catalyst doesn\'t change reactants or products',
        '— it lowers the ridge between them',
      ], { accent: C.amber, alpha: seg(t, 0.55, 1) })
    },
  },

  {
    id: 'rate',
    title: 'From a trickle to a torrent',
    duration: 20000,
    narration:
      "Quantitatively, this is dramatic. Pure 3% hydrogen peroxide at room temperature decomposes at a rate so slow you cannot measure it with the naked eye over an afternoon. Add a dusting of manganese dioxide and the same solution finishes decomposing in under a minute, releasing a liter of oxygen along the way. The catalyst does not make the peroxide more reactive — the molecules are the same molecules. It simply opens a faster door between reactants and products.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'reaction rate — with and without catalyst')
      const w = vp.width
      const h = vp.height
      // two bars: without (short), with (very long)
      const barY1 = vp.padT + h * 0.35
      const barY2 = vp.padT + h * 0.6
      const x0 = vp.padL + w * 0.15
      const noCatW = ease(seg(t, 0.1, 0.4)) * w * 0.08
      const withCatW = ease(seg(t, 0.4, 0.8)) * w * 0.72

      ctx.save()
      ctx.font = '600 13px "DM Sans", sans-serif'
      ctx.fillStyle = C.ink
      ctx.textAlign = 'left'
      ctx.fillText('without catalyst', x0, barY1 - 10)
      ctx.fillText('WITH catalyst', x0, barY2 - 10)
      ctx.fillStyle = C.sage
      ctx.fillRect(x0, barY1, noCatW, 22)
      ctx.fillStyle = C.amber
      ctx.fillRect(x0, barY2, withCatW, 22)
      ctx.restore()

      callout(ctx, vp.padL + w * 0.1, vp.padT + h * 0.82, [
        'same molecules, same products',
        'reaction finishes 10,000× faster',
      ], { alpha: seg(t, 0.8, 1) })
    },
  },

  {
    id: 'enzymes',
    title: 'Your body is doing this right now',
    duration: 22000,
    narration:
      "Here is the loveliest part. Your own cells generate small amounts of hydrogen peroxide as a byproduct of normal metabolism, and left alone that peroxide would damage you. So your cells contain an enzyme called catalase whose only job is to catalyze exactly this reaction — the same one we just watched. A single catalase molecule converts roughly forty thousand peroxide molecules into water and oxygen every second, at body temperature, continuously, in every liver cell you have. Nature did biochemistry before anyone else did.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      drawCanvas(ctx, vp, 'catalase — your body\'s version of MnO₂')
      const w = vp.width
      const h = vp.height
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.5
      // big enzyme (lobed blob) with H2O2 molecules docking and coming out as H2O + O2
      wash(ctx, cx, cy, 120, C.sage, 0.3)
      ctx.save()
      ctx.fillStyle = C.sage
      ctx.strokeStyle = C.moss
      ctx.lineWidth = 2
      ctx.beginPath()
      // lobed organic shape
      ctx.moveTo(cx - 60, cy)
      ctx.bezierCurveTo(cx - 60, cy - 50, cx - 20, cy - 60, cx, cy - 40)
      ctx.bezierCurveTo(cx + 30, cy - 70, cx + 70, cy - 40, cx + 60, cy - 10)
      ctx.bezierCurveTo(cx + 80, cy + 20, cx + 40, cy + 60, cx + 10, cy + 50)
      ctx.bezierCurveTo(cx - 30, cy + 70, cx - 70, cy + 40, cx - 60, cy)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = C.cream
      ctx.font = '700 18px "DM Serif Display", Georgia, serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('catalase', cx, cy)
      ctx.restore()
      // peroxide flying in from left, water + O2 flying out right
      const flow = (t * 3) % 1
      const inX = lerp(vp.padL + w * 0.05, cx - 70, flow)
      const outX = lerp(cx + 70, vp.padL + w * 0.95, flow)
      drawMolecule(ctx, inX, cy - 20, 'H₂O₂', C.acid, { radius: 14 })
      drawMolecule(ctx, outX, cy - 30, 'H₂O', C.acid, { radius: 12 })
      drawMolecule(ctx, outX + 30, cy + 10, 'O₂', C.base, { radius: 12 })
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.85, [
        '40,000 molecules per second',
        '— in every liver cell, right now',
      ], { accent: C.amber, alpha: seg(t, 0.5, 1) })
    },
  },
]

export const CATALYSIS_PEROXIDE_EXPLAINER = {
  id: 'catalysis-peroxide',
  title: 'Catalysts — faster chemistry, zero consumption',
  scenes,
}
