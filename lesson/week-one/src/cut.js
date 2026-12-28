// Analytic orthographic projection. The great circle lives in z=0. The
// moving plane cuts a disk through the sphere; only the segment in z=0
// represents the chord of the problem. Drawing and drag share this basis.
import { tr } from '../../../lib/diagram-i18n.ts'
import { solve, rad, fmt } from '../../first-five/src/relations.js'
import { cutLens } from './projection.js'
import { ice, orange, mint, paper, pi, mid, plus, length } from './geo-ink.js'
const vertex = `#version 300 es
void main(){
 vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`
const fragment = `#version 300 es
precision highp float;
uniform vec3 ex,ey,ez,axis,normal;
uniform vec2 centre,size;
uniform float scale,shift,slicing;
out vec4 color;
float line(float d,float s){return 1.-smoothstep(.0,max(.0005,fwidth(d)*s),abs(d));}
float tile(vec2 coord){
 vec2 g=abs(fract(coord-.5)-.5)/max(fwidth(coord),vec2(.00001));
 return 1.-smoothstep(0.,.84,min(g.x,g.y));
}
float box(vec2 p,vec2 b,float radius){
 vec2 d=abs(p)-b+radius;
 return length(max(d,vec2(0.)))+min(max(d.x,d.y),0.)-radius;
}
void main(){
 vec2 st=(gl_FragCoord.xy-centre)/scale;
 vec3 eye=st.x*ex+st.y*ey;
 float radial=length(st);
 float z=sqrt(max(.0,1.-dot(st,st)));
 vec3 N=normalize(eye+ez*(z+.00001));
 vec3 lamp=normalize(-.47*ex+.69*ey+.58*ez);
 float glass=1.-smoothstep(1.-1.45/scale,1.+.69/scale,radial);
 float rim=pow(1.-z,2.);
 float band=1.-smoothstep(.0,.016,abs(radial-.978));
 float sheen=pow(max(.0,dot(N,lamp)),18.);
 float nd=dot(ez,normal);
 float t=(shift-dot(eye,normal))/(abs(nd)>.0001?nd:.0001);
 vec3 hit=eye+t*ez;
 vec2 pos=vec2(dot(hit,axis),hit.z);
 float frame=box(pos,vec2(1.3,1.12),.064);
 float board=1.-smoothstep(-1./scale,1./scale,frame);
 board*=slicing*smoothstep(.002,.042,abs(nd));
 float edge=line(frame,1.62);
 float disks=dot(pos,pos)+shift*shift-1.;
 float inside=(1.-smoothstep(-.012,.005,disks))*step(abs(shift),.99999);
 float cutEdge=line(disks,2.4)*step(abs(shift),.99999);
 float warmth=slicing*exp(-5.*abs(dot(N,normal)-shift));
 float v=clamp(.35+.36*N.y+.26*N.x,.0,1.);
 vec3 base=mix(vec3(.015,.13,.231),vec3(.04,.32,.44),v);
 vec3 rimC=mix(vec3(.18,.87,.9),vec3(.66,.86,1.),smoothstep(-.58,.6,N.y));
 vec3 shell=base+rimC*(.76*rim+.33*band)+.05*sheen;
 shell+=.18*vec3(.17,.56,.86)*pow(max(.0,dot(N,normalize(.4*ex-.84*ey+.31*ez))),6.);
 shell+=.13*warmth*vec3(.93,.44,.15);
 float lat=line(sin(N.y*3.14159*5.),.86);
 float lon=line(sin(atan(N.z,N.x)*9.),.85);
 shell+=.097*(lat+lon)*vec3(.72,.89,1.)*step(.036,z);
 vec3 copper=vec3(.98,.47,.146);
 vec3 paper=mix(vec3(.42,.246,.184),vec3(.95,.53,.225),clamp(.69-pos.x*.22+pos.y*.21,.0,1.));
 float raster=tile(pos*4.);
 paper=mix(paper,vec3(1.,.9,.59),.21*raster+.57*edge);
 paper+=pow(max(.0,1.-abs(pos.y+.38)*1.3),12.)*.063;
 float nearSide=step(z,t);
 float amount=mix(.50,.80,nearSide);
 vec3 c=mix(shell,paper,amount*board);
 if(inside>0.){
   vec3 gold=mix(vec3(.97,.393,.065),vec3(1.,.824,.298),clamp(.67-pos.x*.28+pos.y*.72,.0,1.));
   gold+=.08*raster;
   c=mix(c,gold,inside*board*.88);
 }
 c+=vec3(1.,.59,.24)*cutEdge*.66*board;
 c+=vec3(.99,.65,.24)*exp(-abs(disks)*16.)*.24*board;
 c=mix(c,paper,1.-glass);
 vec3 spec=reflect(-ez,N);
 vec2 reflection=vec2(dot(spec,ex),dot(spec,ey));
 float softbox=box(mat2(.9,-.436,.436,.9)*(reflection-vec2(-.53,.46)),vec2(.34,.066),.043);
 float glint=1.-smoothstep(-.04,.034,softbox);
 glint*=step(.1,dot(spec,ez));
 float caustic=pow(max(.0,1.-abs(radial-.936)*25.),2.);
 c+=(.43*glint+.32*sheen+.13*caustic)*vec3(.82,.95,1.)*glass;
 c+=vec3(.66,.96,1.)*(line(radial-1.,1.8)*.77);
 float alpha=max(glass*.92,board*min(.94,.45+edge*.45+raster*.21));
 color=vec4(clamp(c,.0,1.),alpha);
}`
export function sphereInk(canvas, onChange) {
  let gl, program, vars
  const loc = (s) => gl.getUniformLocation(program, s)
  function boot() {
    try {
      gl = canvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: false,
        preserveDrawingBuffer: true,
        powerPreference: 'low-power',
        depth: false,
        antialias: false,
      })
      if (!gl) return false
      program = gl.createProgram()
      for (const [type, src] of [
        [gl.VERTEX_SHADER, vertex],
        [gl.FRAGMENT_SHADER, fragment],
      ]) {
        const shader = gl.createShader(type)
        gl.shaderSource(shader, src)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
        gl.attachShader(program, shader)
        gl.deleteShader(shader)
      }
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
      vars = Object.fromEntries(
        ['ex', 'ey', 'ez', 'axis', 'normal', 'centre', 'scale', 'shift', 'slicing'].map((s) => [s, loc(s)]),
      )
      return true
    } catch (err) {
      console.warn(tr('切面啟用向量畫法'), err)
      return false
    }
  }
  let ok = boot()
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    ok = false
    onChange()
  })
  canvas.addEventListener('webglcontextrestored', () => {
    ok = boot()
    onChange()
  })
  return function draw(lens, x, y, r, k, w, h, slicing = true) {
    if (!ok || gl.isContextLost()) return false
    const d = Math.min(Math.max(1.5, devicePixelRatio || 1), 2, 2950 / w, 2000 / h)
    const px = Math.round(w * d),
      py = Math.round(h * d)
    if (canvas.width !== px || canvas.height !== py) {
      canvas.width = px
      canvas.height = py
    }
    gl.viewport(0, 0, px, py)
    gl.useProgram(program)
    for (const key of ['ex', 'ey', 'ez']) gl.uniform3fv(vars[key], lens[key])
    gl.uniform3fv(vars.axis, lens.u)
    gl.uniform3fv(vars.normal, lens.n)
    gl.uniform2f(vars.centre, x * d, (h - y) * d)
    gl.uniform1f(vars.scale, r * d)
    gl.uniform1f(vars.shift, k)
    gl.uniform1f(vars.slicing, slicing ? 1 : 0)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    return true
  }
}

// The fallback uses the same projection. It also provides the exact straight-on construction.
export function paintCut(ctx, fig, state, glass) {
  const { w, h, small, fs, g, scale: s, line, path, text, spot, dot } = ctx
  const { pitch, yaw, front, seen } = state
  const p = fig.p,
    sol = solve(fig),
    k = p.d / p.r,
    l = sol.half / p.r
  const lens = cutLens(p, front ? 0 : yaw, front ? 0 : pitch)
  const { point, project, n, u } = lens
  const X = (x, y, z = 0) => project(point(x, y, z))
  const plane = [
    [-1.3, k, -1.12],
    [1.3, k, -1.12],
    [1.3, k, 1.12],
    [-1.3, k, 1.12],
  ]
  const hull = plane.map((v) => X(...v))
  const extrema = [...hull, [1, 1], [-1, -1]]
  const minX = Math.min(...extrema.map((q) => q[0])),
    minY = Math.min(...extrema.map((q) => q[1]))
  const maxX = Math.max(...extrema.map((q) => q[0])),
    maxY = Math.max(...extrema.map((q) => q[1]))
  const top = small ? 39 : 46,
    foot = small ? 34 : 42,
    pad = small ? 14 : 28
  const r = Math.min((w - 2 * pad) / (maxX - minX), (h - top - foot) / (maxY - minY))
  const x = w * 0.5 - r * (maxX + minX) * 0.5,
    y = (h + top - foot) * 0.5 - r * (maxY + minY) * 0.5
  const O = [x, y],
    at = (...v) => plus(O, X(...v), r),
    H = at(0, k),
    A = at(-l, k),
    B = at(l, k),
    normal = project(n),
    direction = project(u)
  const coords = plane.map((v) => at(...v))
  const drawSphere = !front && glass(lens, x, y, r, k, w, h)
  const ring = (a, b, fn, N = 128) => Array.from({ length: N + 1 }, (_, i) => fn(a + ((b - a) * i) / N))
  if (!drawSphere) {
    const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.52, 0, x, y, r)
    gr.addColorStop(0, '#39728a')
    gr.addColorStop(0.62, '#173e57')
    gr.addColorStop(0.93, '#154560')
    gr.addColorStop(1, '#4f9db1')
    dot(O, gr, r, ice, 1.6)
    if (!front) {
      for (let v = -0.8; v < 1; v += 0.2) {
        const q = Math.sqrt(1 - v * v)
        path(
          ring(0, 2 * pi, (b) => at(q * Math.cos(b), v, q * Math.sin(b))),
          '#cdffff37',
          0.9,
        )
      }
      path([...coords, coords[0]], orange, 1.4, [], 0, '#f2903a44')
    }
  }
  const equator = ring(0, 2 * pi, (b) => at(Math.cos(b), Math.sin(b)))
  if (!front) {
    path(equator, '#affeffa6', 1.5 * s, [6 * s, 5 * s])
    if (sol.count === 2) {
      const disk = ring(0, 2 * pi, (b) => at(l * Math.cos(b), k, l * Math.sin(b)))
      path(disk, '#ffe89f', 1.75 * s, [], 7, drawSphere ? '' : '#fe99257a')
    }
  } else path(equator, ice, s * 2.85, [], 13)
  const edge = at(-1.255, k)
  line(edge, at(1.255, k), '#ffe6aa', 2 * s, [], 6)
  text(plus(edge, normal, -15 * s), 'ℓ', '#fff5d3', fs * 1.3, 'math')
  const sign = k < 0 ? -1 : 1
  if (seen && sol.count === 2 && k !== 0) {
    path([O, H, B, O], ice, s * 1.7, [], 0, '#133a569d')
    line(O, B, paper, 2.3 * s)
    if (length(A, H) > 42 * s)
      for (const P of [A, B]) {
        const v = mid(P, H)
        line(plus(v, normal, 7 * s), plus(v, normal, -7 * s), '#fbfeff', 2 * s)
      }
  }
  if (k !== 0) {
    line(O, H, seen ? ice : '#dbeaf6d9', 2 * s, [5 * s, 5 * s])
    const side = sol.count === 2 ? Math.min(l, Math.abs(k)) * 0.45 : Math.abs(k) * 0.35,
      t = Math.min(r * side, 17 * s)
    if (t > 4 && seen) {
      const a = plus(H, normal, -t * sign),
        b = plus(H, direction, t)
      path([a, plus(a, direction, t), b], paper, 1.7 * s)
    }
  }
  if (sol.count === 2) {
    line(A, B, '#142030cc', 7 * s)
    line(A, B, '#fff1a7', 4.2 * s, [], 10)
    dot(A, orange, 4.8 * s)
    dot(B, orange, 4.8 * s)
    text(
      plus(plus(A, direction, l > 0.88 ? 3 * s : -11 * s), normal, sign * 20 * s),
      'A',
      '#fffadf',
      fs * 1.2,
      'math',
    )
    text(
      plus(plus(B, direction, l > 0.88 ? -6 * s : 10 * s), normal, sign * 20 * s),
      'B',
      '#fffadf',
      fs * 1.2,
      'math',
    )
  }
  if ((seen && k !== 0) || sol.count === 1) {
    if (sol.count === 1 || length(O, H) > fs) {
      dot(H, sol.count === 1 ? orange : ice, 4.4 * s)
      if (sol.count !== 2 || length(H, B) > fs * 2.4)
        text(plus(H, normal, sign * 20 * s), sol.count === 1 ? 'T' : 'H', paper, fs * 1.13, 'math')
    }
  }
  dot(O, paper, 4.4 * s)
  text(plus(O, normal, -sign * 21 * s), 'O', paper, fs * 1.2, 'math')
  const handle = at(1.176, k)
  spot(handle)
  // A simultaneous, undistorted front view helps distinguish a genuine
  // intersection from one that only looks like an intersection in projection.
  const inset = Math.min(150, h * 0.29, w * 0.175)
  if (!front && w > 526 && (w - x - r > inset + 8 || (length(H, O) > 0.9 * r && w - x > inset + r * 0.69))) {
    const iw = inset,
      ih = inset,
      c = [w - iw * 0.57 - 11, h - ih * 0.58 - 13],
      u = Math.min(iw * 0.319, (ih * 0.33) / Math.max(1, Math.abs(k)))
    g.save()
    g.beginPath()
    g.roundRect(c[0] - iw * 0.5, c[1] - ih * 0.5, iw, ih, 14)
    g.fillStyle = '#041e2ac4'
    g.fill()
    g.strokeStyle = '#b4eaf334'
    g.lineWidth = 1
    g.stroke()
    g.translate(0, -ih * 0.055)
    const dot2 = (a, b) => [
      c[0] + (lens.u[0] * a + lens.n[0] * b) * u,
      c[1] - (lens.u[1] * a + lens.n[1] * b) * u,
    ]
    dot(c, '#163f56', u, ice, 1.77)
    line(dot2(-1.25, k), dot2(1.25, k), orange, 1.85)
    if (sol.count === 2) {
      line(dot2(-l, k), dot2(l, k), '#fff3bf', 3)
      for (const a of [-l, l]) dot(dot2(a, k), orange, 3, paper, 1.1)
    }
    if (sol.count === 1) dot(dot2(0, k), orange, 3, paper, 1.2)
    if (seen) {
      line(c, dot2(0, k), ice, 1.5, [3, 3])
      if (sol.count === 2) line(c, dot2(l, k), paper, 1.3)
    }
    dot(c, paper, 2.5, paper, 0)
    text([c[0], c[1] + ih * 0.447], tr('正視圖'), '#dfeff6', Math.min(14, iw * 0.122), 'thin')
    g.restore()
  }
  const dx = (normal[0] * r) / p.r,
    dy = (normal[1] * r) / p.r
  return {
    handle,
    drag: (px, py) => p.d + (px * dx + py * dy) / Math.max(0.001, dx * dx + dy * dy),
    gl: !!drawSphere,
    extra: { r, O, A, H, B },
  }
}
