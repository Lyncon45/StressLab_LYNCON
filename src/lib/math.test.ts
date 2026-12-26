import assert from 'node:assert/strict'
import { stressAnalysis, rosetteAnalysis } from './math.ts'
const near=(a:number,b:number,e=1e-8)=>assert.ok(Math.abs(a-b)<e, `${a} ≠ ${b}`)
// Automated edge-condition checks required for the practical.
let x=stressAnalysis({sx:0,sy:0,txy:50,theta:0}); near(x.s1,50);near(x.s2,-50);near(x.tmax,50) // pure shear
x=stressAnalysis({sx:100,sy:0,txy:0,theta:0});near(x.s1,100);near(x.s2,0) // uniaxial
x=stressAnalysis({sx:80,sy:80,txy:0,theta:12}); assert.equal(x.principalDeg,null) // equal biaxial
x=stressAnalysis({sx:-80,sy:-20,txy:0,theta:0});near(x.s1,-20);near(x.s2,-80) // compressive
const r=rosetteAnalysis({type:'rectangular',a:0,b:0,c:0,e:200,nu:.3});near(r.sx,0);near(r.sy,0);near(r.txy,0) // zero strain
console.log('✓ pure shear, uniaxial, equal biaxial, compression, and zero strain passed')
