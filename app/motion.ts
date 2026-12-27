import {finish,office,pickup} from './routePath'
// Fractional chapters are interpolated from measured document offsets.
export class SceneTimeline {
 progress=0
 current=0
 draw=()=>{}
 subscribe(draw:()=>void){
  this.draw=draw
  draw()
  return ()=>{this.draw=()=>{}}
 }
}
export function pose(p:number){
 const ramp=(a:number,b:number)=>Math.min(1,Math.max(0,(p-a)/(b-a)))
 function ease(a:number,b:number){const t=ramp(a,b);return t*t*(3-2*t)}
 const city=ease(1.38,2.67),hill=ease(3.36,5.96)**.58
 const travelled=pickup*(1-(1-ramp(0,.64))**2)+(office-pickup)*city+(finish-office)*hill
 const enter=ease(.96,1.22),exit=ease(2.89,3.08)
 const walk=ease(.64,.96)+ease(3.08,3.58)
 const seated=enter-exit
 const door=ease(.64,.84)-ease(1.22,1.37)+ease(2.68,2.89)-ease(3.09,3.34)
 const clip=p<.96||p>=3.08?'Walking':p<1.22?'Entering':p<2.89?'Seated':'Exiting'
 const daylight=ease(3.45,4.35)
 return {travelled,shot:cameraShot(p),door,seated,walk,clip,enter,exit,daylight,
 z:5.3-3.7*ease(.64,.96)-1.25*seated+10*ease(3.08,3.58),
 offset:.215*Math.cos(Math.PI*Math.min(5,p))+.51*ease(5,6)-.08*ease(6,7)}
}


// Chapter, forward offset, camera height, side offset, vertical field of view.
const shots=[
 [0,4,1.45,5,44],[.43,2,1.1,6,44],[.64,0,2.3,8.4,44],
 [1.38,0,2.3,8.4,44],[1.73,-7,3.1,2.6,48],
 [2,-3,13,3.2,46],[2.34,1,4,8,44],[2.67,0,2.3,8.4,44],
 [3.36,0,2.3,8.4,44],[3.72,-8,3.5,2,49],
 [4,-6,8,9,53],[4.48,-2,14,4,48],[5,4,1.25,5,43],
 [5.55,2,2.3,7,45],[6,2,2.1,9,44],[7,-5,6,12,50]
]
function cameraShot(p:number){
 const next=shots.findIndex(s=>s[0]>p)
 if(next<0)return shots[shots.length-1]
 const a=shots[next-1],b=shots[next]
 const t=(p-a[0])/(b[0]-a[0])
 return a.map((v,i)=>v+(b[i]-v)*t*t*(3-2*t))
}
