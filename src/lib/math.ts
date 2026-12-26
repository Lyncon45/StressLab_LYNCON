/** Engineering equations: positive normal stress is tensile; positive physical shear is plotted upward. */
export type StressInput = { sx: number; sy: number; txy: number; theta: number }
export type StressResult = {
  avg: number; radius: number; s1: number; s2: number; tmax: number; principalDeg: number | null;
  shearDeg: number | null; sn: number; tnt: number; isotropic: boolean
}
const rad = (d: number) => d * Math.PI / 180
const deg = (r: number) => r * 180 / Math.PI
export const normalize = (d: number) => ((d % 180) + 180) % 180
export function stressAnalysis({ sx, sy, txy, theta }: StressInput): StressResult {
  const avg = (sx + sy) / 2, half = (sx - sy) / 2
  const radius = Math.hypot(half, txy), isotropic = radius < 1e-10
  const a = rad(2 * theta)
  return { avg, radius, s1: avg + radius, s2: avg - radius, tmax: radius,
    principalDeg: isotropic ? null : normalize(deg(.5 * Math.atan2(2 * txy, sx - sy))),
    shearDeg: isotropic ? null : normalize(deg(.5 * Math.atan2(2 * txy, sx - sy)) + 45),
    sn: avg + half * Math.cos(a) + txy * Math.sin(a),
    tnt: -half * Math.sin(a) + txy * Math.cos(a), isotropic }
}
export type RosetteType = 'rectangular' | 'delta'
export type RosetteInput = { type: RosetteType; a: number; b: number; c: number; e: number; nu: number }
export type RosetteResult = { ex: number; ey: number; gxy: number; e1: number; e2: number; eavg: number; eradius: number; gammaMax: number; principalDeg: number | null; sx: number; sy: number; txy: number; s1: number; s2: number; G: number }
/** Inputs are microstrain and GPa; stresses return as MPa (because GPa × microstrain = MPa × 10⁻³). */
export function rosetteAnalysis(i: RosetteInput): RosetteResult {
  const ex = i.a, ey = i.type === 'rectangular' ? i.c : (2*i.b + 2*i.c - i.a)/3
  const gxy = i.type === 'rectangular' ? 2*i.b - i.a - i.c : 2*(i.b-i.c)/Math.sqrt(3)
  const eavg = (ex+ey)/2, eradius = Math.hypot((ex-ey)/2, gxy/2)
  const e1 = eavg+eradius, e2=eavg-eradius, isotropic=eradius < 1e-10
  const fac = i.e * 0.001 / (1-i.nu*i.nu) // E GPa -> MPa and με -> dimensionless strain
  const sx=fac*(ex+i.nu*ey), sy=fac*(ey+i.nu*ex), G=i.e*1000/(2*(1+i.nu))
  const txy=G*gxy/1e6, s1=fac*(e1+i.nu*e2), s2=fac*(e2+i.nu*e1)
  return {ex,ey,gxy,e1,e2,eavg,eradius,gammaMax:2*eradius,principalDeg:isotropic?null:normalize(deg(.5*Math.atan2(gxy,ex-ey))),sx,sy,txy,s1,s2,G}
}
export const fmt = (n: number | null, p=2) => n === null ? 'Undefined' : Number.isFinite(n) ? n.toFixed(p) : '—'
export const csv = (filename: string, rows: [string, string | number][]) => { const s='data:text/csv;charset=utf-8,'+encodeURIComponent(rows.map(x=>x.map(v=>`"${v}"`).join(',')).join('\n')); const a=document.createElement('a'); a.href=s;a.download=filename;a.click() }
