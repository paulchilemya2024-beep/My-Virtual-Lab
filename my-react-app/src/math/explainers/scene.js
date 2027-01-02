// A shared drawing space keeps circles round and captions inside a narrow phone.
export const aqua = '#65e4ee'
export const gold = '#ffd279'
export const violet = '#c4aeff'
export const mint = '#84edb2'
export const ink = '#0b192c'
export const white = '#f2f7ff'
export const dim = '#92a9c5'
export const turn = Math.PI * 2
export const ramp = (t, start = 0, end = 1) => Math.max(0, Math.min(1, (t - start) / (end - start)))

function brush(ctx) {
  function path(points, color = dim, width = 2, fill) {
    ctx.beginPath()
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
    if (fill) {
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
    }
    ctx.lineWidth = width
    ctx.strokeStyle = color
    ctx.stroke()
  }
  function box(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  function dot(x, y, r, color = aqua) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, turn)
    ctx.fillStyle = color
    ctx.fill()
  }
  function label(x, y, value, color = white, size = 17, maxWidth = 318) {
    ctx.font = '600 ' + size + 'px "Segoe UI", Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = color
    const text = String(value)
    if (!text.includes('₂')) {
      ctx.fillText(text, x, y, maxWidth)
      return
    }
    // Draw a lowered digit even on devices missing Unicode subscript glyphs.
    const normal = ctx.font
    const parts = text.split(/(₂)/).map(part => {
      const sub = part === '₂'
      ctx.font = sub ? normal.replace(size + 'px', size * 0.75 + 'px') : normal
      const token = sub ? '2' : part
      return { token, font: ctx.font, dy: sub ? size * 0.25 : 0, width: ctx.measureText(token).width }
    })
    const width = parts.reduce((sum, part) => sum + part.width, 0)
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(Math.min(1, maxWidth / width), 1)
    ctx.textAlign = 'left'
    let offset = -width / 2
    for (const part of parts) {
      ctx.font = part.font
      ctx.fillText(part.token, offset, part.dy)
      offset += part.width
    }
    ctx.restore()
  }
  function arrow(x, y, u, v, color = aqua) {
    const angle = Math.atan2(v - y, u - x)
    if (Math.hypot(v - y, u - x) < 4) return
    path([[x, y], [u, v]], color, 3)
    for (const a of [angle - 0.5, angle + 0.5]) {
      path([[u, v], [u - 9 * Math.cos(a), v - 9 * Math.sin(a)]], color, 3)
    }
  }
  return { path, box, dot, label, arrow }
}

// The player supplies eased progress and can seek straight to any chapter.
// Reconstruct each frame from progress alone so pauses and replays are stable.
export function lesson(id, title, chapters, paint) {
  return {
    id, title,
    scenes: chapters.map(([heading, narration, result], index) => ({
      id: id + '-' + index,
      title: heading,
      narration,
      duration: Math.max(8500, narration.split(/\s+/).length * 350),
      view: { xMin: 0, xMax: 340, yMin: 0, yMax: 264 },
      draw(ctx, { width, height }, t) {
        ctx.save()
        try {
          const scale = Math.min(width / 340, height / 264)
          ctx.translate((width - 340 * scale) / 2, (height - 264 * scale) / 2)
          ctx.scale(scale, scale)
          ctx.lineJoin = ctx.lineCap = 'round'
          const pen = brush(ctx)
          pen.label(170, 18, heading, white, 19)
          paint(pen, index, ramp(t, 0.06, 0.86))
          pen.box(5, 222, 330, 39, '#142c44')
          ctx.globalAlpha = ramp(t, 0.45, 0.62)
          pen.label(170, 242, result, mint, 18)
        } finally {
          ctx.restore()
        }
      },
    })),
  }
}
