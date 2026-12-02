// Explainer for Cell Osmosis. Water moves through a semi-permeable membrane
// toward the saltier side, chasing concentration equilibrium. We follow one
// red blood cell through pure water (swells, bursts), saline (steady), and
// 10% salt (shrivels), then show why a plant cell can brave all three.
import { seg, lerp, ease, C, drawCanvas, callout, drawMolecule, wash } from './_chemHelpers.js'

// Draw a round cell with current size (scale), fill color, and optional
// rupture state. Used for the animal cell through its three solutions.
function drawAnimalCell(ctx, cx, cy, baseR, scale, { burst = 0 } = {}) {
  const r = baseR * scale
  ctx.save()
  // soft pink interior
  wash(ctx, cx, cy, r * 1.25, '#d26b7a', 0.35)
  ctx.fillStyle = '#e89ca6'
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 1.8
  ctx.beginPath()
  if (burst > 0.01) {
    // ragged edges — several arc segments with gaps
    for (let i = 0; i < 10; i += 1) {
      const a0 = (i / 10) * Math.PI * 2
      const a1 = ((i + 0.6) / 10) * Math.PI * 2
      const rr = r + burst * ((i * 7) % 8)
      ctx.moveTo(cx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr)
      ctx.arc(cx, cy, rr, a0, a1)
    }
  } else {
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
  }
  ctx.fill()
  ctx.stroke()
  // nucleus
  if (burst < 0.3) {
    ctx.fillStyle = '#8a3f4f'
    ctx.beginPath()
    ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

// Plant cell: rigid green square wall with a pink membrane inside that
// shrinks/grows while the wall holds firm.
function drawPlantCell(ctx, cx, cy, size, membraneScale) {
  ctx.save()
  // cell wall (rigid, sage)
  wash(ctx, cx, cy, size * 0.9, C.sage, 0.3)
  ctx.strokeStyle = C.moss
  ctx.fillStyle = 'rgba(166, 185, 133, 0.5)'
  ctx.lineWidth = 3
  ctx.strokeRect(cx - size / 2, cy - size / 2, size, size)
  ctx.fillRect(cx - size / 2, cy - size / 2, size, size)
  // membrane (flexible, pink) scaled inside the wall
  const mSize = size * membraneScale
  ctx.fillStyle = '#e89ca6'
  ctx.strokeStyle = '#8a3f4f'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.ellipse(cx, cy, mSize / 2, mSize / 2 * 0.85, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // nucleus in the center
  ctx.fillStyle = '#8a3f4f'
  ctx.beginPath()
  ctx.arc(cx, cy, mSize * 0.14, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

// Draw a semi-permeable membrane with water passing through more than sugar.
function drawMembrane(ctx, x, yTop, yBot) {
  ctx.save()
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 2
  ctx.setLineDash([6, 4])
  ctx.beginPath()
  ctx.moveTo(x, yTop)
  ctx.lineTo(x, yBot)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()
}

const scenes = [
  {
    id: 'membrane',
    title: 'A wall with selective holes',
    duration: 20000,
    narration:
      "A living cell is wrapped in a membrane — a thin fatty sheet that keeps the inside in and most of the outside out. It is not a solid wall, though. It is dotted with pores, and crucially, those pores are size-selective. Small molecules like water slip through easily, in both directions, all day long. Big molecules like sugar and salt and protein cannot. That one-sided selectivity is the entire reason osmosis exists: water can equalize, big solutes cannot.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'small water molecules pass — sugar cannot')
      const cx = vp.padL + w * 0.5
      const yTop = vp.padT + h * 0.2
      const yBot = vp.padT + h * 0.8
      drawMembrane(ctx, cx, yTop, yBot)
      // left: water + sugar mixed; right: pure water
      // water molecules shuttle across, sugar bounces
      const phase = t * 2.5
      for (let i = 0; i < 6; i += 1) {
        const ph = (phase + i * 0.4) % 2
        const x = ph < 1 ? lerp(cx - 60, cx + 60, ph) : lerp(cx + 60, cx - 60, ph - 1)
        const y = yTop + 20 + (i / 6) * (yBot - yTop - 40)
        drawMolecule(ctx, x, y, 'H₂O', C.acid, { radius: 11 })
      }
      // sugar on left only, big, bouncing off membrane
      for (let i = 0; i < 4; i += 1) {
        const x = cx - 80 - ((phase + i * 0.7) % 1) * 30
        const y = yTop + 30 + i * 36
        drawMolecule(ctx, x, y, 'sugar', C.gold, { radius: 18 })
      }
      callout(ctx, vp.padL + w * 0.05, yBot - 50, [
        'membrane = size filter',
        'water ✓   sugar ✗',
      ], { alpha: seg(t, 0.4, 0.95) })
    },
  },

  {
    id: 'driving-force',
    title: 'Water chases dilution',
    duration: 22000,
    narration:
      "Here is what happens when a cell finds itself on one side of that membrane and a saltier solution sits on the other. Water molecules on both sides are constantly jiggling through the pores at random. But on the saltier side, each water molecule is partly tied up around a salt ion, less free to drift. On the less-salty side, water is freer. The net effect is that more water molecules make it across from the free side to the tied-up side than the other way around. Water quietly flows toward the saltier side — not pushed by anything, just statistical drift.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'water flows toward the saltier side')
      const cx = vp.padL + w * 0.5
      const yTop = vp.padT + h * 0.2
      const yBot = vp.padT + h * 0.8
      drawMembrane(ctx, cx, yTop, yBot)
      // salt on right
      for (let i = 0; i < 6; i += 1) {
        const x = cx + 60 + (i % 3) * 30
        const y = yTop + 30 + Math.floor(i / 3) * 70
        drawMolecule(ctx, x, y, 'salt', C.amber, { radius: 14 })
      }
      // water flowing right (more right than left)
      for (let i = 0; i < 8; i += 1) {
        const ph = ease((t * 0.8 + i * 0.12) % 1)
        const x = lerp(cx - 100, cx + 100, ph)
        const y = yTop + 20 + (i / 8) * (yBot - yTop - 40)
        drawMolecule(ctx, x, y, 'H₂O', C.acid, { radius: 10 })
      }
      // big arrow pointing right
      ctx.save()
      ctx.strokeStyle = C.sage
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(vp.padL + w * 0.2, vp.padT + h * 0.92)
      ctx.lineTo(vp.padL + w * 0.8, vp.padT + h * 0.92)
      ctx.lineTo(vp.padL + w * 0.75, vp.padT + h * 0.89)
      ctx.moveTo(vp.padL + w * 0.8, vp.padT + h * 0.92)
      ctx.lineTo(vp.padL + w * 0.75, vp.padT + h * 0.95)
      ctx.stroke()
      ctx.font = '600 13px "DM Sans", sans-serif'
      ctx.fillStyle = C.sage
      ctx.textAlign = 'center'
      ctx.fillText('net water flow', cx, vp.padT + h * 0.95 + 14)
      ctx.restore()
    },
  },

  {
    id: 'hypotonic',
    title: 'Cell in pure water — it swells and bursts',
    duration: 22000,
    narration:
      "Drop a red blood cell into a drop of pure water. The inside of the cell is a salty cytoplasm — about 0.9% salt — and the outside is pure water. Water rushes IN, trying to equalize. The cell swells. Its membrane can stretch a little, but a red blood cell has no rigid wall to brace against the pressure, so once it reaches about one-and-a-half times its normal volume, the membrane simply tears. The cell bursts. This is what happens if you ever accidentally injected pure water into a vein — within minutes, every red cell in the vicinity would rupture.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'cell in pure H₂O → swells → bursts')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.5
      wash(ctx, cx, cy, 160, C.acid, 0.3)
      // t: 0..0.6 swelling, 0.6..1 bursting
      const swell = ease(seg(t, 0, 0.6))
      const scale = lerp(1, 1.55, swell)
      const burstPhase = seg(t, 0.6, 0.85)
      drawAnimalCell(ctx, cx, cy, 45, scale, { burst: burstPhase * 8 })
      // water arrows pointing in
      ctx.save()
      ctx.strokeStyle = C.sage
      ctx.lineWidth = 2
      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * Math.PI * 2
        const x1 = cx + Math.cos(a) * 110
        const y1 = cy + Math.sin(a) * 70
        const x2 = cx + Math.cos(a) * 80
        const y2 = cy + Math.sin(a) * 55
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
      ctx.restore()
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.84, [
        'no wall to brace against',
        '— membrane tears',
      ], { accent: C.rose, alpha: seg(t, 0.7, 1) })
    },
  },

  {
    id: 'isotonic',
    title: 'Cell in matched saline — no change',
    duration: 20000,
    narration:
      "Put the same red cell into 0.9% saline — the same concentration as the inside — and nothing happens. Water still moves through the membrane, but now equally in both directions, because both sides have the same concentration of dissolved stuff. The cell stays its normal, slightly pinched disk shape indefinitely. This is why IV fluids are never pure water; they are matched to blood at exactly 0.9% salt, specifically so that red cells drifting past them keep their volume. The medical word for 'matched' here is isotonic.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'cell in 0.9% saline — isotonic, stable')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.5
      wash(ctx, cx, cy, 160, C.base, 0.25)
      drawAnimalCell(ctx, cx, cy, 45, 1.0)
      // salt dots evenly around
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2 + t * 0.4
        const r = 90 + Math.sin(t + i) * 8
        drawMolecule(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.7, 'salt', C.amber, { radius: 10 })
      }
      // equal arrows both directions
      ctx.save()
      ctx.strokeStyle = C.sage
      ctx.lineWidth = 2
      for (let i = 0; i < 4; i += 1) {
        const a = (i / 4) * Math.PI * 2
        const x1 = cx + Math.cos(a) * 80
        const y1 = cy + Math.sin(a) * 55
        const x2 = cx + Math.cos(a) * 55
        const y2 = cy + Math.sin(a) * 38
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.moveTo(x2, y2)
        ctx.lineTo(x1, y1)
        ctx.stroke()
      }
      ctx.restore()
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.85, [
        'equal flow in both directions',
        '— this is why IV saline is 0.9%',
      ], { alpha: seg(t, 0.5, 1) })
    },
  },

  {
    id: 'hypertonic',
    title: 'Cell in 10% salt — it shrivels',
    duration: 22000,
    narration:
      "Finally, drop that same cell into a 10% salt solution — a pickle brine, basically. Now the outside is far saltier than the inside, so water rushes OUT, trying to equalize in the other direction. The cell shrinks, the membrane crinkles, the shape puckers up. We call it crenation — the cell has survived, but it is dehydrated and no longer functional. This is why sailors never drank sea water. It is why bacteria die inside salt-cured meat. And it is why plants wilt in overly fertilized soil: the roots are being osmotically drained.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'cell in 10% salt → water OUT → crenation')
      const cx = vp.padL + w * 0.5
      const cy = vp.padT + h * 0.5
      wash(ctx, cx, cy, 160, C.amber, 0.25)
      const shrink = ease(t)
      const scale = lerp(1, 0.55, shrink)
      // draw crenated (irregular) outline when shrunk
      ctx.save()
      wash(ctx, cx, cy, 45 * scale * 1.25, '#d26b7a', 0.35)
      ctx.fillStyle = '#e89ca6'
      ctx.strokeStyle = C.ink
      ctx.lineWidth = 1.8
      ctx.beginPath()
      const r = 45 * scale
      for (let i = 0; i <= 24; i += 1) {
        const a = (i / 24) * Math.PI * 2
        const wobble = shrink > 0.3 ? (i % 2 === 0 ? -4 : 4) * shrink : 0
        const rr = r + wobble
        const x = cx + Math.cos(a) * rr
        const y = cy + Math.sin(a) * rr
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = '#8a3f4f'
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
      // salt around (lots of it)
      for (let i = 0; i < 14; i += 1) {
        const a = (i / 14) * Math.PI * 2 + t * 0.3
        const rad = 100 + Math.sin(t + i) * 6
        drawMolecule(ctx, cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.7, 'salt', C.amber, { radius: 10 })
      }
      // arrows pointing out
      ctx.save()
      ctx.strokeStyle = C.amber
      ctx.lineWidth = 2
      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * Math.PI * 2
        const x1 = cx + Math.cos(a) * 50
        const y1 = cy + Math.sin(a) * 36
        const x2 = cx + Math.cos(a) * 80
        const y2 = cy + Math.sin(a) * 58
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
      ctx.restore()
      callout(ctx, vp.padL + w * 0.06, vp.padT + h * 0.85, [
        'water drains out to dilute the brine',
        '— cell shrivels and fails',
      ], { accent: C.amber, alpha: seg(t, 0.6, 1) })
    },
  },

  {
    id: 'plant',
    title: 'Why plants are tougher — the cell wall',
    duration: 24000,
    narration:
      "Plant cells have a trick animals don't: a rigid cell wall of cellulose surrounding the membrane. In pure water, the membrane pushes outward and the wall pushes back, so the cell swells only until it is firm — a good thing, actually, called turgor, and it is what keeps lettuce crisp. In salty water, the membrane shrinks away from the wall, a condition called plasmolysis — the plant wilts but the structure survives, and if we add water again the cell re-inflates like a tiny balloon. One wall of cellulose turns a fragile sack into a resilient building block. That is why you can see a tree.",
    view: { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    draw(ctx, stage, t) {
      const { vp } = stage
      const w = vp.width
      const h = vp.height
      drawCanvas(ctx, vp, 'plant cell wall holds the shape, whatever the soak')
      // three snapshots: pure water (turgid), isotonic (normal), hypertonic (plasmolysed)
      const cells = [
        { x: 0.22, label: 'pure water → turgid', mScale: 0.92 },
        { x: 0.5,  label: '0.9% salt → normal',   mScale: 0.75 },
        { x: 0.78, label: '10% salt → plasmolysed', mScale: 0.45 },
      ]
      cells.forEach((c, i) => {
        const reveal = ease(seg(t, 0.1 + i * 0.22, 0.3 + i * 0.22))
        if (reveal < 0.02) return
        const cx = vp.padL + w * c.x
        const cy = vp.padT + h * 0.45
        ctx.save()
        ctx.globalAlpha = reveal
        drawPlantCell(ctx, cx, cy, 100, c.mScale)
        ctx.fillStyle = C.ink
        ctx.font = '600 11px "DM Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(c.label, cx, cy + 75)
        ctx.restore()
      })
      callout(ctx, vp.padL + w * 0.08, vp.padT + h * 0.82, [
        'cellulose wall holds shape',
        'membrane can shrink without the cell dying',
      ], { alpha: seg(t, 0.75, 1) })
    },
  },
]

export const OSMOSIS_EXPLAINER = {
  id: 'osmosis',
  title: 'Osmosis — why water chases dilution',
  scenes,
}
