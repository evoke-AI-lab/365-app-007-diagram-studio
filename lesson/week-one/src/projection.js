import { rad } from '../../first-five/src/relations.js'
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export function cutLens(p, yaw, pitch) {
  const q = rad(yaw),
    h = rad(pitch),
    r = rad(p.angle)
  const ex = [Math.cos(q), 0, -Math.sin(q)],
    ey = [-Math.sin(q) * Math.sin(h), Math.cos(h), -Math.cos(q) * Math.sin(h)]
  const ez = [Math.sin(q) * Math.cos(h), Math.sin(h), Math.cos(q) * Math.cos(h)]
  const u = [Math.cos(r), Math.sin(r), 0],
    n = [-Math.sin(r), Math.cos(r), 0]
  const point = (x, y, z = 0) => [u[0] * x + n[0] * y, u[1] * x + n[1] * y, z]
  const project = (v) => [dot(v, ex), -dot(v, ey)]
  const forward = (v) => dot(v, ez)
  return { ex, ey, ez, u, n, point, project, forward }
}
