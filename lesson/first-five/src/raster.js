// Write the physical resolution of a browser-produced PNG so desktop editors
// that honour pHYs place it at the teacher's selected size.
function checksum(data) {
  let v = 0xffffffff
  for (const octet of data) {
    v ^= octet
    for (let i = 0; i < 8; i++) v = v & 1 ? (v >>> 1) ^ 0xedb88320 : v >>> 1
  }
  return (v ^ 0xffffffff) >>> 0
}
export function pngDensity(bytes, pixels, mm) {
  const ppm = Math.round((1000 * pixels) / mm)
  const chunk = new Uint8Array(21),
    out = new DataView(chunk.buffer)
  out.setUint32(0, 9)
  chunk.set([112, 72, 89, 115], 4)
  out.setUint32(8, ppm)
  out.setUint32(12, ppm)
  chunk[16] = 1
  out.setUint32(17, checksum(chunk.subarray(4, 17)))
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const parts = [bytes.subarray(0, 33), chunk]
  for (let pos = 33; pos + 12 <= bytes.length; ) {
    const end = pos + view.getUint32(pos) + 12
    if (view.getUint32(pos + 4) !== 0x70485973) parts.push(bytes.subarray(pos, end))
    pos = end
  }
  const result = new Uint8Array(parts.reduce((n, part) => n + part.length, 0))
  let i = 0
  for (const part of parts) {
    result.set(part, i)
    i += part.length
  }
  return result
}
